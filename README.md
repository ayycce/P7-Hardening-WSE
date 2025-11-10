# UTS Web Service Engineering (20251)

Project ini adalah RESTful API untuk Ujian Tengah Semester mata kuliah Web Service Engineering.

- **Nama:** Aisyah Safitri
- **NIM:** 230104040117
- **Resource:** `articles` (Digit akhir NIM: 7)

---

## 🚀 Cara Menjalankan Proyek

1.  **Clone repository** (jika di-upload ke GitHub) atau download file.
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Jalankan server (mode development):**
    ```bash
    npm run dev
    ```
4.  Server akan berjalan di `http://localhost:3000`.

---

## 🎯 Spesifikasi API (7 RESTful Principles)

[cite_start]API ini menerapkan 7 Prinsip RESTful[cite: 55, 56]:
1.  **Resource-Oriented URI:** Menggunakan kata benda jamak (`/api/articles`).
2.  **Proper HTTP Methods:** Menggunakan `GET`, `POST`, `PUT`, `DELETE`.
3.  **Stateless Communication:** Server tidak menyimpan state atau session.
4.  **Consistent Status Codes:** Menggunakan `200`, `201`, `204`, `400`, `404`.
5.  **JSON Representation:** Semua respon data dalam format JSON.
6.  **Validation & Error Handling:** Validasi input untuk field wajib.
7.  **Discoverability:** Menyediakan endpoint `/api/info` untuk metadata service.

---

## 📚 Dokumentasi Endpoint

Berikut adalah daftar endpoint yang tersedia untuk resource `articles`:

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/info` | Informasi service (Nama, NIM, Resource) | `200` |
| `GET` | `/api/articles` | Ambil semua data articles | `200` |
| `GET` | `/api/articles/:id` | Ambil data article berdasarkan ID | `200` / `404` |
| `POST` | `/api/articles` | Tambah data article baru | `201` / `400` |
| `PUT` | `/api/articles/:id` | Update data article | `200` / `400` / `404` |
| `DELETE` | `/api/articles/:id` | Hapus data article | `204` / `404` |