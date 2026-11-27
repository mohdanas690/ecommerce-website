const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const path = require('path');

const routes = require('./routes');
const { notFound, errorHandler } = require('./middlewares/error.middleware');

const app = express();

// Security headers
app.use(helmet());

// CORS — allow the React dev server
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Sanitize MongoDB operator injection
app.use(mongoSanitize());

// HTTP request logger (not in test env)
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// Rate limiting: 200 requests per 15 minutes per IP
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// All API routes
app.use('/api/v1', routes);

// 404 + global error handler (must be last)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
