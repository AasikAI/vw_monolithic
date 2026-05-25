import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { connectDB } from './config/db';
import { loggerMiddleware, notFound, securityMiddleware, rateLimiter } from './middlewares/middleware';
import { errorHandler } from './middlewares/errorHandler';
import routes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(securityMiddleware);
app.use(rateLimiter);
app.use(loggerMiddleware);
app.use('/api', routes);

app.get('/api/status', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.use(notFound);
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to the database', error);
    process.exit(1);
  });
