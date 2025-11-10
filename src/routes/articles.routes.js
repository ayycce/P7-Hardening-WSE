const express = require('express');
const router = express.Router();

// Import controller
const articleController = require('../controllers/articles.controller.js');

// === Rute untuk /api/info ===
// GET /api/info
router.get('/info', articleController.getApiInfo);


// === Rute untuk /api/articles ===

// GET /api/articles (Ambil semua data)
router.get('/articles', articleController.getAllArticles);

// POST /api/articles (Tambah data baru)
router.post('/articles', articleController.createArticle);


// === Rute untuk /api/articles/:id ===

// GET /api/articles/:id (Ambil data berdasarkan id)
router.get('/articles/:id', articleController.getArticleById);

// PUT /api/articles/:id (Update data)
router.put('/articles/:id', articleController.updateArticle);

// DELETE /api/articles/:id (Hapus data)
router.delete('/articles/:id', articleController.deleteArticle);


// Export router
module.exports = router;