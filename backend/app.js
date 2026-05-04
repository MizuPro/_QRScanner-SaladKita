const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./src/middlewares/errorHandler');

const path = require('path');
const app = express();

// Middlewares
// Matikan CSP dan CORP di helmet untuk development agar gambar lokal tidak terblokir oleh beda port (frontend 5173 vs backend 3000)
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: false,
}));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Salad Kita API is running' });
});

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/dashboard', require('./src/routes/dashboardRoutes'));
app.use('/api/bahan', require('./src/routes/bahanBakuRoutes'));
app.use('/api/bowl', require('./src/routes/bowlRoutes'));
app.use('/api/menu', require('./src/routes/menuRoutes'));
app.use('/api/loyalty', require('./src/routes/loyaltyRoutes'));
app.use('/api/batch', require('./src/routes/batchRoutes'));
app.use('/api/qr', require('./src/routes/qrRoutes'));
app.use('/api/scan', require('./src/routes/scanRoutes'));
app.use('/api/feedback', require('./src/routes/feedbackRoutes'));
app.use('/api/lokasi', require('./src/routes/lokasiRoutes'));

// Error Handler
app.use(errorHandler);

module.exports = app;
