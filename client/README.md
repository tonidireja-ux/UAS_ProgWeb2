Billing WiFi – Sistem Informasi Billing dan Pembayaran Layanan Internet WiFi
Deskripsi

Billing WiFi merupakan aplikasi web full-stack yang dikembangkan untuk membantu penyedia layanan internet skala kecil, seperti RT/RW Net atau ISP lokal, dalam mengelola proses administrasi pelanggan secara terintegrasi.

Aplikasi ini memudahkan admin dalam mengelola data pelanggan, paket internet, tagihan, pembayaran, serta memantau histori pembayaran. Selain itu, pelanggan dapat melakukan pengecekan tagihan melalui halaman yang telah disediakan.

Permasalahan

Proses administrasi layanan internet yang masih dilakukan secara manual sering menimbulkan berbagai kendala, seperti:

Kesulitan mengelola data pelanggan.
Kesalahan pencatatan pembayaran.
Sulit mengetahui pelanggan yang belum membayar tagihan.
Penyimpanan data yang tidak terpusat.
Sulit melihat riwayat pembayaran pelanggan.

Aplikasi Billing WiFi dikembangkan sebagai solusi untuk membantu proses administrasi menjadi lebih cepat, rapi, dan terdokumentasi.

Fitur Utama
Admin
Login Admin
Dashboard
CRUD User
CRUD Paket Internet
CRUD Pelanggan
CRUD Tagihan
CRUD Pembayaran
Histori Pembayaran
Pencarian Data Pelanggan
Pelanggan
Cek Tagihan berdasarkan kode pelanggan.
Teknologi yang Digunakan
Frontend
React.js
Vite
Bootstrap 5
Axios
React Router DOM
React Toastify
SweetAlert2
React Icons
Backend
Node.js
Express.js
Prisma ORM
Database
PostgreSQL
Struktur Project
UAS_ProgWeb2
│
├── backend
│   ├── prisma
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── package.json
│   └── ...
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── ...
│
└── README.md
Cara Menjalankan Aplikasi
1. Clone Repository
git clone https://github.com/tonidireja-ux/UAS_ProgWeb2.git

Masuk ke folder project.

cd UAS_ProgWeb2
2. Menjalankan Backend

Masuk ke folder backend.

cd backend

Install dependency.

npm install

Buat file .env.

Contoh:

DATABASE_URL="postgresql://username:password@localhost:5432/databayar"
JWT_SECRET=your_secret_key
PORT=5000

Lakukan migrasi database.

npx prisma migrate dev

Jalankan backend.

npm run dev

Backend akan berjalan pada:

http://localhost:5000
3. Menjalankan Frontend

Buka terminal baru.

Masuk ke folder frontend.

cd frontend

Install dependency.

npm install

Jalankan aplikasi.

npm run dev

Frontend akan berjalan pada:

http://localhost:5173
Database

Database yang digunakan adalah PostgreSQL dengan Prisma ORM.

Beberapa tabel utama:

User
Paket
Pelanggan
Tagihan
Pembayaran

Seluruh tabel saling berelasi untuk mendukung proses administrasi layanan internet.

Alur Penggunaan
Admin melakukan login.
Admin membuat data paket internet.
Admin menambahkan data pelanggan.
Admin membuat atau mengelola tagihan pelanggan.
Admin mencatat pembayaran pelanggan.
Sistem menyimpan histori pembayaran.
Pelanggan dapat mengecek status tagihan melalui halaman Cek Tagihan.
Pengembang

Proyek ini dikembangkan sebagai tugas mata kuliah Pemrograman Web 2.

Developer: Toni Direja

Lisensi

Proyek ini dibuat untuk keperluan pembelajaran dan pengembangan akademik.