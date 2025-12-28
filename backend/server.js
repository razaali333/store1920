const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes'); // ← ADD THIS

const app = express();
const PORT = process.env.PORT || 5000;

/**
 * Middleware Setup
 */
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * API Routes
 */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Store1920 API is running',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      orders: '/api/orders',
      admin: '/api/admin'  // ← ADD THIS
    }
  });
});

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);  // ← ADD THIS

/**
 * Error Handling
 */
app.use(notFound);
app.use(errorHandler);

/**
 * Start Server
 */
async function startServer() {
  try {
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ Database connection failed. Please check your configuration.');
      process.exit(1);
    }

    app.listen(PORT, () => {
      console.log('\n╔═══════════════════════════════════════╗');
      console.log('║       Store1920 Backend API          ║');
      console.log('╚═══════════════════════════════════════╝\n');
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🌐 API URL: http://localhost:${PORT}`);
      console.log('\n📚 Available endpoints:');
      console.log('   GET    /api/products');
      console.log('   GET    /api/products/:id');
      console.log('   GET    /api/products/categories');
      console.log('   POST   /api/orders');
      console.log('   GET    /api/orders/:id');
      console.log('   GET    /api/orders');
      console.log('   GET    /api/admin/summary');           // ← ADD THIS
      console.log('   GET    /api/admin/orders');            // ← ADD THIS
      console.log('   PATCH  /api/admin/orders/:id/status\n'); // ← ADD THIS
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();