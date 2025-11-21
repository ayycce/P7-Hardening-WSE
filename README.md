# Praktikum 7: Hardening RESTful API Express.js

Proyek ini adalah kelanjutan dari proyek UTS Web Service Engineering. Fokus praktikum ini adalah meningkatkan keamanan, observabilitas (logging), dan monitoring pada API.

- **Nama:** Aisyah Safitri
- **NIM:** 230104040117
- **Resource:** `articles`
- **Topik:** Hardening, Security, Logging, Monitoring

---

## 🛡️ Fitur Baru (Hardening)

Sesuai modul Praktikum 7, berikut adalah fitur yang ditambahkan:

1.  **Keamanan (Security):**
    -   `Helmet`: Mengamankan HTTP Headers dari kerentanan umum.
    -   `CORS`: Mengontrol akses domain (Cross-Origin Resource Sharing).
    -   `Express Rate Limit`: Membatasi jumlah request (100 request/15 menit) untuk mencegah serangan DDoS/Brute Force.
2.  **Logging:**
    -   `Morgan`: Mencatat log setiap request HTTP ke terminal/console.
3.  **Monitoring:**
    -   Endpoint `/api/health` untuk mengecek uptime dan status server.
4.  **Konfigurasi:**
    -   Menggunakan `dotenv` (.env) untuk manajemen variabel lingkungan yang aman.
5.  **Error Handling:**
    -   Global Error Handler untuk menangani error secara terpusat dan konsisten.

---

## 🚀 Cara Instalasi & Menjalankan

1.  **Clone repository** (atau download folder).
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Setup Environment Variable:**
    -   Buat file `.env` di root folder.
    -   Salin isi dari `.env.example` atau gunakan konfigurasi berikut:
    ```ini
    PORT=3000
    RATE_LIMIT=100
    NODE_ENV=development
    ```
4.  **Jalankan server:**
    ```bash
    npm run dev
    ```

---

## 📚 Daftar Endpoint

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | **[BARU]** Cek status server & uptime | `200` |
| `GET` | `/api/info` | Informasi identitas service | `200` |
| `GET` | `/api/articles` | Ambil semua data articles | `200` |
| `GET` | `/api/articles/:id` | Ambil satu article by ID | `200` / `404` |
| `POST` | `/api/articles` | Tambah article baru | `201` / `400` |
| `PUT` | `/api/articles/:id` | Update article | `200` / `400` |
| `DELETE` | `/api/articles/:id` | Hapus article | `204` / `404` |

---

## 🧪 Pengujian

Pengujian dilakukan menggunakan **Postman**. Bukti screenshot pengujian keamanan (header helmet, rate limit) dan endpoint health disertakan dalam pengumpulan tugas.