// server/index.js
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// ===================================
// MIDDLEWARE
// ===================================
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ===================================
// API ROUTES
// ===================================

// Import routes AFTER app initialization
const weatherRoutes = require('./routes/weather');
const newsRoutes = require('./routes/news');
const currencyRoutes = require('./routes/currency');
const productsRoute = require('./routes/products');

// Weather API routes
app.use('/api/weather', weatherRoutes);

// News API routes
app.use('/api/news', newsRoutes);

// Currency API routes
app.use('/api/currency', currencyRoutes);

// Products API routes
app.use('/api/products', productsRoute);

// ===================================
// ADDITIONAL ENDPOINTS
// ===================================

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// ===================================
// SERVE FRONTEND
// ===================================

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// ===================================
// ERROR HANDLING
// ===================================

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('💥 Server Error:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// ===================================
// START SERVER
// ===================================
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════╗
  ║                                               ║
  ║     🚀 Tech Weather Store API Server         ║
  ║                                               ║
  ║     Server running on port ${PORT}              ║
  ║     http://localhost:${PORT}                    ║
  ║                                               ║
  ║     API Endpoints:                            ║
  ║     • GET /api/health                         ║
  ║     • GET /api/weather/:city                  ║
  ║     • GET /api/news                           ║
  ║     • GET /api/currency/:from/:to             ║
  ║     • GET /api/products                       ║
  ║                                               ║
  ║     Frontend:                                 ║
  ║     • http://localhost:${PORT}                  ║
  ║                                               ║
  ╚═══════════════════════════════════════════════╝
  `);
  
  // Check for required environment variables
  if (!process.env.OPENWEATHER_API_KEY) {
    console.warn('⚠️  Warning: OPENWEATHER_API_KEY is not set');
  }
  if (!process.env.NEWS_API_KEY) {
    console.warn('⚠️  Warning: NEWS_API_KEY is not set');
  }
  if (!process.env.EXCHANGERATE_API_KEY) {
    console.warn('⚠️  Warning: EXCHANGERATE_API_KEY is not set');
  }
});