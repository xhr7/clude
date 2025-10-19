import express from 'express';
import { permissiveCorsMiddleware } from './middleware/cors';
import feedbackRoutes from './routes/feedback';

const app = express();
const PORT = 3001;

// INTENTIONAL: Permissive CORS middleware allows all origins
app.use(permissiveCorsMiddleware);

// INTENTIONAL: No request size limits - allows large payloads
app.use(express.json());

// INTENTIONAL: No CSRF protection
// INTENTIONAL: No rate limiting middleware
// INTENTIONAL: No helmet or security headers

app.use('/api/feedback', feedbackRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log('⚠️  WARNING: This server contains intentional security weaknesses for educational purposes');
});
