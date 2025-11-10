// Import module 'express'
const express = require('express');

// Aplikasi express
const app = express();

// Port
const PORT = 3000;

// Middleware
app.use(express.json());

// === Rute API ===
// Impor file routes
const apiRoutes = require('./routes/articles.routes.js');

app.use('/api', apiRoutes);

// Root Route (Rute Utama)
app.get('/', (req, res) => {
  res.send('UTS Web Service Engineering - Aisyah Safitri (230104040117)');
});

// Jalankan Server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});