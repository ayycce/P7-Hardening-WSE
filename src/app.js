// src/app.js

// 1. Panggil dotenv paling atas
require('dotenv').config();

const express = require('express');
// Import library keamanan & logging
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Import routes dan error handler
const articleRoutes = require('./routes/articles.routes.js');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// === MIDDLEWARES ===

// 1. Middleware Dasar (Parsing JSON)
app.use(express.json());

// 2. Helmet (Keamanan Header HTTP) [cite: 62]
app.use(helmet());

// 3. CORS (Keamanan Akses Domain) [cite: 63]
// Kita izinkan akses dari mana saja dulu untuk kemudahan testing Postman
// Atau gunakan: { origin: 'http://localhost:5173' } jika ingin ketat sesuai modul
app.use(cors()); 

// 4. Morgan (Logging Request) [cite: 65]
app.use(morgan("combined"));

// 5. Rate Limiter (Pembatasan Request) [cite: 67-72]
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 100, // limit 100 request per IP
  message: {
    status: "fail",
    message: "Terlalu banyak request, silakan coba lagi setelah 15 menit."
  }
});
app.use(limiter);


// === ROUTES ===

// Rute Utama API (Kita pasang di /api karena di file routes sudah ada /articles)
app.use('/api', articleRoutes);

// Endpoint Monitoring / Health Check [cite: 77-79]
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Root Route
app.get('/', (req, res) => {
  res.send('Praktikum 7 - Hardening API (Aisyah Safitri)');
});


// === ERROR HANDLING ===

// Middleware Error Handler Global (Wajib diletakkan paling bawah setelah routes) [cite: 82]
app.use(errorHandler);


// === SERVER ===

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});