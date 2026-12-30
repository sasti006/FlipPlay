# FlipPlay — Demo Modul 6

FlipPlay merupakan aplikasi platform streaming sederhana yang dikembangkan menggunakan Laravel 12 sebagai backend REST API dan JavaScript sebagai frontend. Aplikasi ini merupakan pengembangan dari proyek FlipPlay Modul 4 dan Modul 5.

Proyek ini dibuat untuk memenuhi tugas Demo Praktikum Web Modul 6.

## Teknologi yang Digunakan

- PHP 8.3
- Laravel 12
- MySQL
- JWT Authentication
- JavaScript (ES Modules)
- Axios
- Vite
- HTML dan CSS
- Postman

## Fitur Utama

### 1. Authentication
- Registrasi akun pengguna.
- Login menggunakan email dan password.
- Penyimpanan JWT token pada localStorage.
- Logout melalui API.
- Validasi autentikasi menggunakan token.

### 2. Role-Based Access Control (RBAC)
- Role `user` untuk pengguna biasa.
- Role `creator` untuk pengelola konten.
- Creator dapat mengakses Creator Studio.
- User tidak dapat mengakses fitur khusus Creator.
- Middleware melindungi endpoint berdasarkan role pengguna.

### 3. Media Management
- Menampilkan daftar media pada halaman Home.
- Menambahkan media melalui Creator Studio.
- Menghapus media oleh Creator.
- Menampilkan informasi judul, jenis, genre, dan tahun rilis.

### 4. File Upload
- Upload gambar cover media.
- Menggunakan FormData untuk mengirim file.
- Penyimpanan file pada `storage/app/public/media`.
- Menampilkan gambar menggunakan URL yang diberikan API.

### 5. Frontend
- Halaman Home.
- Halaman Login.
- Halaman Register.
- Halaman Creator Studio.
- Loading state.
- Penanganan error dan validasi.
- Tampilan responsif.

## Arsitektur Backend dan Frontend

Aplikasi FlipPlay terdiri dari dua bagian utama, yaitu Backend dan Frontend. Kedua bagian tersebut saling terintegrasi melalui REST API.

### 1. Backend

Backend dikembangkan menggunakan Laravel 12 dan berfungsi untuk mengelola proses aplikasi di sisi server.

Backend bertanggung jawab untuk:
- Mengelola autentikasi pengguna menggunakan JWT Authentication.
- Mengatur hak akses pengguna berdasarkan role menggunakan Middleware.
- Mengelola data media melalui Controller dan Model.
- Melakukan validasi data menggunakan Form Request.
- Mengelola upload dan penyimpanan gambar menggunakan Laravel Storage.
- Menghubungkan aplikasi dengan database MySQL menggunakan Eloquent ORM.
- Mengirimkan respons API dalam format JSON menggunakan API Resource.

### 2. Frontend

Frontend dikembangkan menggunakan JavaScript (ES Modules), Axios, Vite, HTML, dan CSS.

Frontend bertanggung jawab untuk:
- Menampilkan halaman Home, Login, Register, dan Creator Studio.
- Mengirim request ke backend melalui Axios.
- Mengelola JWT token untuk autentikasi pengguna.
- Mengambil dan menampilkan data media dari REST API.
- Menangani proses penambahan dan penghapusan media.
- Menampilkan loading state dan pesan error.
- Menangani validasi input dari respons backend.

### 3. Integrasi Backend dan Frontend

Frontend berkomunikasi dengan backend menggunakan REST API. Request dikirim melalui Axios, kemudian backend memproses request, melakukan validasi, dan mengakses database apabila diperlukan.

Setelah proses selesai, backend mengembalikan respons dalam format JSON. Frontend menerima respons tersebut dan menampilkan hasilnya kepada pengguna.

## Struktur Autentikasi dan Hak Akses

| Fitur | Guest | User | Creator |
|---|---|---|---|
| Melihat Home | Ya | Ya | Ya |
| Register | Ya | Tidak perlu | Tidak perlu |
| Login | Ya | Tidak perlu | Tidak perlu |
| Creator Studio | Tidak | Tidak | Ya |
| Menambahkan media | Tidak | Tidak | Ya |
| Menghapus media | Tidak | Tidak | Ya |

## Persiapan dan Instalasi

### 1. Install Dependency Backend

```bash
composer install
```

### 2. Konfigurasi Environment

Salin `.env.example` menjadi `.env`.

```powershell
Copy-Item .env.example .env
```

Kemudian buat application key:

```bash
php artisan key:generate
```

### 3. Konfigurasi Database

Buat database MySQL bernama `flipplay`.

Sesuaikan konfigurasi `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Jalankan Migration

```bash
php artisan migrate
```

### 5. Generate JWT Secret

```bash
php artisan jwt:secret
```

### 6. Buat Storage Link

```bash
php artisan storage:link
```

### 7. Install Dependency Frontend

```bash
npm install
```

### 8. Jalankan Laravel

```bash
php artisan serve
```

### 9. Jalankan Vite

Buka terminal baru:

```bash
npm run dev
```

Aplikasi dapat diakses melalui:

```text
http://127.0.0.1:8000
```

## Daftar Endpoint API

Semua endpoint menggunakan prefix `/api`.

Keterangan:
- Guest: Tidak memerlukan autentikasi.
- JWT: Memerlukan Bearer Token.
- Creator: Hanya pengguna dengan role `creator`.

### A. Authentication

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| POST | `/api/auth/register` | Tidak | Guest | Registrasi akun baru |
| POST | `/api/auth/login` | Tidak | Guest | Login dan mendapatkan JWT |
| POST | `/api/auth/logout` | JWT | User/Creator | Logout |
| GET | `/api/auth/me` | JWT | User/Creator | Mendapatkan informasi pengguna aktif |

### B. Media

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| GET | `/api/media` | Tidak | Semua | Menampilkan daftar media |
| POST | `/api/media` | JWT | Creator | Menambahkan media |
| GET | `/api/media-search` | Tidak | Semua | Pencarian media |
| GET | `/api/media/{medium}` | Tidak | Semua | Menampilkan detail media |
| PUT/PATCH | `/api/media/{medium}` | JWT | Creator | Memperbarui media |
| DELETE | `/api/media/{medium}` | JWT | Creator | Menghapus media |

### C. Koleksi Media Pengguna

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| GET | `/api/users/{user}/collection` | JWT | User/Creator | Melihat koleksi pengguna |
| POST | `/api/users/{user}/collection/{media}` | JWT | User/Creator | Menambahkan media ke koleksi |
| DELETE | `/api/users/{user}/collection/{media}` | JWT | User/Creator | Menghapus media dari koleksi |

### D. Format Autentikasi

Endpoint yang memerlukan JWT menggunakan header:

```text
Authorization: Bearer {access_token}
Accept: application/json
```

Endpoint publik tidak memerlukan token.

## Upload Gambar

Penambahan media menggunakan `multipart/form-data`.

Field yang dikirim:

- `title`
- `type`
- `genre`
- `release_year`
- `description`
- `file_path` (gambar)

Format gambar yang didukung: JPG, JPEG, PNG, dan WEBP dengan ukuran maksimal 10 MB.

API mengembalikan `file_url` yang digunakan frontend untuk menampilkan gambar cover.

## Penanganan Error

| Status Code | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 401 | Belum terautentikasi |
| 403 | Tidak memiliki izin |
| 404 | Data tidak ditemukan |
| 422 | Validasi gagal |
