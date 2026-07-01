import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { createPipeline } from './composition';
import { signageRouter } from './routes/signage';
import { wayfindingRouter } from './routes/wayfinding';

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const CONFIG_DIR = process.env.A3S_CONFIG_DIR;

const pipeline = createPipeline(CONFIG_DIR);

const app = express();
app.use(express.json({ limit: '2mb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok', system: 'A3S' }));

app.use('/api/signage', signageRouter(pipeline));
app.use('/api/wayfinding', wayfindingRouter(pipeline));

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[A3S]', err);
  const message = err instanceof Error ? err.message : 'Internal server error';
  res.status(500).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`A3S API listening on http://localhost:${PORT}`);
});

export { app };
