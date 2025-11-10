// Import data dummy yang sudah dibuat
let articlesData = require('../data/articles.data.js');

// === FUNGSI UNTUK ENDPOINT /api/info ===

/**
 * @desc    Menampilkan informasi API
 * @route   GET /api/info
 * @access  Public
 */
exports.getApiInfo = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API Service untuk UTS Web Service Engineering",
    data: {
      nama: "Aisyah Safitri",
      nim: "230104040117",
      resource: "articles"
    }
  });
};

// === FUNGSI UNTUK ENDPOINT /api/articles ===

/**
 * @desc    Mengambil semua data articles
 * @route   GET /api/articles
 * @access  Public
 */
exports.getAllArticles = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Data semua articles berhasil diambil",
    data: articlesData
  });
};

/**
 * @desc    Mengambil satu data article berdasarkan ID
 * @route   GET /api/articles/:id
 * @access  Public
 */
exports.getArticleById = (req, res) => {
  const id = parseInt(req.params.id);

  // Cari artikel di array 'articlesData' berdasarkan ID
  const article = articlesData.find(a => a.id === id);

  if (article) {
    res.status(200).json({
      status: "success",
      message: `Data article dengan ID ${id} berhasil diambil`,
      data: article
    });
  } else {
    res.status(404).json({
      status: "fail",
      message: `Data article dengan ID ${id} tidak ditemukan`
    });
  }
};

/**
 * @desc    Membuat data article baru
 * @route   POST /api/articles
 * @access  Public
 */
exports.createArticle = (req, res) => {
  // Ambil data (title, author, content) dari body request (req.body)
  const { title, author, content } = req.body;

  // --- Validasi Input ---
  if (!title || !author || !content) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'title', 'author', dan 'content' wajib diisi"
    });
  }

  const newId = articlesData.length > 0 ? Math.max(...articlesData.map(a => a.id)) + 1 : 1;

  // Buat objek artikel baru
  const newArticle = {
    id: newId,
    title: title,
    author: author,
    content: content
  };

  // Masukkan artikel baru ke dalam array 'articlesData'
  articlesData.push(newArticle);

  res.status(201).json({
    status: "success",
    message: "Data article berhasil dibuat",
    data: newArticle
  });
};

/**
 * @desc    Meng-update data article berdasarkan ID
 * @route   PUT /api/articles/:id
 * @access  Public
 */
exports.updateArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author, content } = req.body;

  // Cari index (posisi) artikel yang mau di-update
  const articleIndex = articlesData.findIndex(a => a.id === id);

  // 1. Cek apakah artikelnya ada
  if (articleIndex === -1) {
    return res.status(404).json({
      status: "fail",
      message: `Data article dengan ID ${id} tidak ditemukan`
    });
  }

  // Cek validasi input
  if (!title || !author || !content) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'title', 'author', dan 'content' wajib diisi"
    });
  }

  // Update Data
  const updatedArticle = {
    id: id,
    title: title,
    author: author,
    content: content
  };

  articlesData[articleIndex] = updatedArticle;

  // Kirim status 200 (OK) [cite: 60]
  res.status(200).json({
    status: "success",
    message: `Data article dengan ID ${id} berhasil di-update`,
    data: updatedArticle
  });
};

/**
 * @desc    Menghapus data article berdasarkan ID
 * @route   DELETE /api/articles/:id
 * @access  Public
 */
exports.deleteArticle = (req, res) => {
  const id = parseInt(req.params.id);

  // Cari artikelnya
  const article = articlesData.find(a => a.id === id);

  // Cek apakah artikelnya ada
  if (!article) {
    return res.status(404).json({
      status: "fail",
      message: `Data article dengan ID ${id} tidak ditemukan`
    });
  }

  // Hapus artikel dari array
  articlesData = articlesData.filter(a => a.id !== id);

  res.status(204).send();
};