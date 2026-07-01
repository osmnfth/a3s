# A3S — Accessible Signage Specification System

A production-grade, fully configuration-driven system for generating accessible signage for
public buildings — universities, hospitals, institutions. Supports Greek + multilingual text,
Braille transcription via Liblouis, WCAG 2.1 AA compliance, SVG/PDF/JSON export, and
graph-based wayfinding with automatic signage generation from building structure.

---

## 1. Architecture

A3S uses a **layered, dependency-inverted** architecture:

```
Input (JSON / REST)
  │
  ▼
Validation Layer      — zod schema + accessibility rules (max length, abbreviations, language normalisation)
  │
  ▼
Braille Engine        — LiblouisWasmAdapter (official WASM, cross-platform, no system install)
  │                     with deterministic MockBrailleAdapter fallback
  ▼
Rules Engine          — typography plan (viewing-distance bands × importance weight),
  │                     WCAG contrast math, semantic theme resolution
  ▼
Layout Engine         — mm-based grid system, per-sign-type slot templates,
  │                     tiny SVG AST builder (no raw string concatenation)
  ▼
Wayfinding Graph      — Nodes/Edges model, Dijkstra shortest path (accessible-only filter),
  │                     automatic SignageInput derivation from building structure
  ▼
Export Layer          — SVG string, PDF (pdfkit + svg-to-pdfkit), CMS-ready JSON bundle
  │
  ▼
API (Express)         — composition root; single file wires concrete implementations
                        into the pipeline; all other modules are agnostic of Express
```

`core` defines **ports** (`LayoutRenderer`, `ExportService`) and never imports `layout` or
`export` — those packages are **plug-in implementations** that satisfy the ports. Swapping the
rendering engine or export format requires touching only `packages/api/src/composition.ts`.

---

## 2. Folder Structure

```
a3s/
  config/                       # ← ONLY place literal defaults live (colors, sizes, tables)
    typography-rules.json       viewing-distance bands, scale factor, font categories (stacks, not names)
    accessibility-rules.json    label length, WCAG contrast minima, approved abbreviations, language map
    color-roles.json            semantic token → default colour (background, textPrimary, …)
    braille.json                language → Liblouis table map, encoding, fallback policy
    layout.json                 mm grid, margins, Braille offset, sign-type slot templates

  packages/
    core/                       types, validation, braille-engine, rules-engine, pipeline
    layout/                     grid-system (mm math), svg-renderer (AST + templates)
    wayfinding/                 BuildingGraph, Dijkstra, signage auto-generation
    export/                     SVG file write, PDF render, JSON CMS bundle
    api/                        Express server + composition root
```

---

## 3. Example SignageInput (JSON Schema)

This matches the spec's example payload and is the canonical input format accepted by
`POST /api/signage` and `SignagePipeline.generate()`:

```json
{
  "id": "office-001",
  "type": "room_sign",
  "label": "Γραφείο Πρύτανη",
  "language": "el",
  "braille": true,
  "location": { "building": "A", "floor": 2 },
  "style": { "importance": "high" },
  "viewingDistanceMeters": 1.5
}
```

**Field notes:**
- `type`: `room_sign` | `directional` | `corridor` | `multi_language`
- `language`: any key in `accessibility-rules.json > languageNormalization`; unmapped codes pass through as-is
- `importance`: `low` | `medium` | `high` — multiplied against the typography scale factor
- `viewingDistanceMeters`: optional; defaults by sign type (`room_sign` → 1.5 m, `directional`/`corridor` → 6 m)
- `braille: false` skips Liblouis entirely; Braille slot omitted from SVG output
- `secondaryLabels[]` — additional language lines (for `multi_language` type)
- `destinations[]` — rows for `directional` / `corridor` signs

---

## 4. Example SVG Output

Room sign for `office-001` (simplified; actual output uses real mm dimensions):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"
     width="200mm" height="108mm"
     viewBox="0 0 200 108">

  <!-- Background — colour from theme.background (config/color-roles.json) -->
  <rect x="0" y="0" width="200" height="108" class="background" fill="#FFFFFF"/>

  <!-- Primary label — importance=high × close-range band = large fontSizePt -->
  <text x="12" y="41.6"
        class="text-textPrimary"
        font-size="33.6pt"
        font-weight="bold"
        text-anchor="start"
        fill="#000000">Γραφείο Πρύτανη</text>

  <!-- Braille — always after all text slots; offset controlled by layout.json -->
  <text x="12" y="73.6"
        class="braille-textPrimary"
        font-size="33.6pt"
        font-weight="bold"
        fill="#000000">⠛⠗⠁⠋⠑⠊⠕⠀⠏⠗⠥⠞⠁⠝⠊</text>
</svg>
```

Sibling `layout-metadata` JSON (also available as part of the JSON export bundle):

```json
{
  "signId": "office-001",
  "widthMm": 200,
  "heightMm": 108,
  "grid": 4,
  "slots": [
    { "kind": "text",    "role": "textPrimary", "xMm": 12, "yMm": 12, "wMm": 155, "hMm": 33.6 },
    { "kind": "braille", "role": "textPrimary", "xMm": 12, "yMm": 57, "wMm": 155, "hMm": 10   }
  ],
  "theme": {
    "background": "#FFFFFF", "textPrimary": "#000000",
    "textSecondary": "#333333", "warning": "#B00020",
    "navigationIndicator": "#0B5FFF"
  }
}
```

---

## 5. Braille Engine Abstraction

```
BrailleTranslator (interface)
  ├── LiblouisWasmAdapter  — real, WCAG/tactile-compliant output
  │     • lazy-singleton loads 'liblouis-build' WASM once
  │     • table resolved from braille.json languageTables[languageCode]
  │     • never force-uppercases input unless config.forceUppercase = true
  └── MockBrailleAdapter   — deterministic placeholder; always tagged engine:'mock'
        • Latin a-z/0-9 → known Unicode Braille cells
        • all other chars (Greek, symbols) → filler cell ⠿ with a warning
        • never silently passed off as compliant Braille

BrailleEngine (factory + fallback chain)
  → tries LiblouisWasmAdapter
  → on any failure, if config.fallback.enabled:
      falls back to MockBrailleAdapter and prepends the failure reason to warnings[]
```

Add a new language table in under 2 minutes:

```jsonc
// config/braille.json
{ "languageTables": { "el": "el.ctb", "en": "en-us-g2.ctb", "de": "de-g2.ctb" } }
```

---

## 6. Layout Engine Design

```
MmGrid(layoutConfig)
  .snap(valueMm)         → nearest multiple of config.grid
  .contentOriginX/Y()    → margin-offset origin for slot stacking
  .minDimensions()       → snapped minWidth/minHeight from config

stackBlocks(blocks[], grid, lineSpacingFactor)
  → stacks ContentBlock[] vertically (top → bottom)
  → Braille block extraGapBeforeMm = layout.brailleOffsetFromTextMm
  → INVARIANT: Braille is always appended last by every sign template
     so it is always positioned below all text content without special-casing

renderSign.ts (SvgLayoutRenderer implements core.LayoutRenderer)
  → dispatches by signage.type → roomSign / directionalSign / corridorSign / multiLanguageSign template
  → each template builds ContentBlock[]
  → stackBlocks produces LayoutSlot[] + mm dimensions
  → SVG AST builder generates element tree (no raw string concatenation)
  → serializer escapes all XML special characters
  → colours resolved ONLY via theme semantic-role lookup (never literal)
```

Viewing-distance typography (no sizes hardcoded in code):

| Band   | maxDistance | minFontSizePt | capHeightMm |
|--------|-------------|---------------|-------------|
| close  | 1.5 m       | 24 pt         | 15 mm       |
| medium | 6 m         | 64 pt         | 40 mm       |
| far    | 15 m        | 160 pt        | 100 mm      |

All values live in `config/typography-rules.json` and are multiplied by `importanceWeight` at runtime.

---

## 7. Wayfinding Graph Model

```
NodeKind = entrance | corridor | elevator | decision_point | office | emergency_exit

GraphNode { id, kind, label?, location: {building, floor}, signageRef? }
GraphEdge { from, to, directional, distanceMeters?, accessible?, direction? }

BuildingGraph
  .addNode(node) / .addEdge(edge)
  .neighbors(nodeId, { accessibleOnly? })  — traverses both directions for undirected edges
  .shortestPath(fromId, toId, { accessibleOnly? })
     → Dijkstra (plain-array; building graphs are small)
     → accessible:false edges excluded from step-free routing
  .toJSON() / BuildingGraph.fromJSON(data)

generateSignageForNode(graph, nodeId)
  → derives a directional SignageInput from the node's neighbors
  → feeds directly into SignagePipeline.generate() to produce a rendered sign
```

---

## 8. Design System Rules

| Concern     | Rule |
|-------------|------|
| Colors      | **Never** in code. Semantic roles only (`textPrimary`, `background`, etc.). Defaults in `config/color-roles.json`. Override at render time by injecting `ThemeTokens`. |
| Fonts       | **No specific font names chosen in code.** `config/typography-rules.json` lists only `fallbackStack` arrays tagged as `sansSerifPrimary` / `sansSerifSecondary` with `decorative: false`. |
| Units       | Physical layout in **mm** throughout. No pixels in core logic. Pt used only for SVG text `font-size` attributes (standard SVG unit for typography). |
| Contrast    | WCAG 2.1 AA enforced: 4.5:1 normal text, 3:1 large text (≥24 pt). Computed via the spec formula — no external dependency. Compliance report attached to every generation result. |
| Braille pos.| **Always below text** — not a runtime check but a structural invariant in `stackBlocks`. |

---

## 9. Quick Start

```bash
# Install all workspace dependencies
npm install

# Build all packages (TypeScript project references, dependency-ordered)
npm run build

# Run deterministic unit tests (no network, no liblouis install needed)
npm test

# Start the API server (default port 3000)
npm run dev:api

# Test the spec example via API
curl -X POST http://localhost:3000/api/signage \
  -H 'Content-Type: application/json' \
  -d '{"id":"office-001","type":"room_sign","label":"Γραφείο Πρύτανη","language":"el","braille":true,"location":{"building":"A","floor":2},"style":{"importance":"high"}}'
```

### Environment Variables

| Variable        | Default                     | Description |
|-----------------|-----------------------------|-------------|
| `PORT`          | `3000`                      | HTTP server port |
| `A3S_CONFIG_DIR`| `<repo-root>/config`        | Path to the config directory (override for custom rule sets) |

### Theme injection

Pass a partial `ThemeTokens` object to override any semantic colour at render time:

```bash
curl -X POST http://localhost:3000/api/signage \
  -H 'Content-Type: application/json' \
  -d '{ ..., "theme": { "background": "#003087", "textPrimary": "#FFFFFF" } }'
```

> **Note:** A3S validates WCAG contrast compliance for the injected theme at generation time
> and reports failures in `result.compliance` — it does not silently accept inaccessible themes.

---

## 10. API Reference

| Method | Path | Description |
|--------|------|-------------|
| `GET`  | `/health` | Liveness check |
| `POST` | `/api/signage` | Generate a single sign; returns SVG + JSON layout metadata |
| `POST` | `/api/signage/batch` | Generate an array of signs |
| `POST` | `/api/wayfinding/graph` | Register a BuildingGraph (persisted in-memory) |
| `GET`  | `/api/wayfinding/route?graphId=&from=&to=&accessibleOnly=` | Dijkstra route query |
| `POST` | `/api/wayfinding/signage/:graphId/:nodeId` | Auto-generate + render directional sign for a graph node |

---

*A3S — Accessible Signage Specification System*
