// src/middlewares/errorHandler.js

module.exports = (err, req, res, next) => {
  console.error(err.stack);

  // Mengambil status error (jika ada), atau default ke 500 (Internal Server Error)
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error"
  });
};