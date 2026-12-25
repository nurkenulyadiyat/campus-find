import express from 'express';
import { fileURLToPath } from 'node:url';
import itemsRouter from './routes/items.routes.js';
import logger from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
const clientPath = fileURLToPath(new URL('../../client/', import.meta.url));

app.use(logger);
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api/items', itemsRouter);
app.use(express.static(clientPath));

app.use(notFound);
app.use(errorHandler);

export default app;
