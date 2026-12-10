
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

import connectDB from './config/db.js';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import subjectRoutes from './routes/subjects.js';
import examRoutes from './routes/exams.js';
import markRoutes from './routes/marks.js';

const app = express();
app.set('trust proxy', 1);

// Security and middleware
app.use(helmet({
  contentSecurityPolicy: false
}));

app.use(cors({
  origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5174'
}));

app.use(express.json({ limit: '1mb' }));

app.use(
  '/api/auth/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false
  })
);

// Swagger documentation
const swaggerDocument = YAML.load('./docs/swagger.yaml');

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ProTech API'
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/students', userRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/marks', markRoutes);

// 404 handler
app.use((req, res) =>
  res.status(404).json({ message: 'API route not found' })
);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(409).json({
      message: 'A record with this unique value already exists'
    });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  res.status(500).json({
    message: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});

// Start server
const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`ProTech API running on port ${port}`);
      console.log(`Swagger Docs: /api-docs`);
    });
  })
  .catch(e => {
    console.error('Database connection failed:', e.message);
    process.exit(1);
  });
