<div align="center">

# TUGAS MATA KULIAH PEMROGRAMAN WEB
## BAB 9 & BAB 10: NESTJS MVC, POSTGRESQL & PRISMA ORM
### Pengembangan Backend REST API Setup.ID dari In-Memory MVC hingga Persistensi PostgreSQL (Supabase) Menggunakan Prisma ORM

<br>

<img src="assets/logo.png" width="140" alt="Logo Telkom University Purwokerto">

<br>
<br>

**Disusun Oleh :**

**Muhammad Restu Aditya / 103122400022**  
**SE-08-01**

<br>

<br>

**Dosen Pengampu :**  
Arif Amrulloh, S.Kom., M.Kom.

<br>
<br>

### PROGRAM STUDI S1 SOFTWARE ENGINEERING
### FAKULTAS INFORMATIKA
### TELKOM UNIVERSITY PURWOKERTO
### 2026

</div>

---

# BAB 9 - NestJS Dasar & Struktur MVC

## 1. Penjelasan Program

Aplikasi ini merupakan implementasi backend RESTful API berbasis arsitektur Model-View-Controller (MVC) yang dibangun menggunakan framework NestJS dan bahasa pemrograman TypeScript. Program ini bertindak sebagai penyedia layanan backend untuk platform **Setup.ID**, yaitu sistem katalog dan showcase spesifikasi meja kerja (*workspace*) dan meja bermain gim (*battlestation*).

Backend ini mengelola entitas data utama berupa **Setup** yang memuat informasi spesifikasi perangkat keras, tata letak meja kerja, estimasi anggaran, serta status kelengkapan setup. Pada tahap pengembangan ini, penyimpanan data diimplementasikan sementara di dalam memori kerja (*in-memory array*) pada layer Service tanpa menggunakan sistem basis data relasional fisik, sesuai dengan panduan materi perkuliahan.

Sistem dilengkapi dengan serangkaian endpoint HTTP lengkap (GET, POST, PATCH, DELETE) yang dihubungkan melalui mekanisme *Dependency Injection* (DI), validasi data masukan secara ketat menggunakan *Data Transfer Object* (DTO) dan `class-validator`, serta penanganan skenario galat menggunakan *exception* bawaan NestJS seperti `NotFoundException` dan `ConflictException`. Selain itu, backend telah dikonfigurasi dengan mengaktifkan fitur *Cross-Origin Resource Sharing* (CORS) sehingga dapat terhubung langsung secara mulus dengan antarmuka frontend berbasis React.

---

## 2. Penjelasan Fitur dan Implementasi Kode

Seluruh fungsionalitas backend diuji menggunakan REST Client untuk memverifikasi kebenaran respons HTTP, kode status (*status code*), struktur data JSON, serta ketepatan penanganan galat sebelum dihubungkan ke frontend.

### 1. Menampilkan Seluruh Data Setup (GET /setups)

![GET All Setups](docs/screenshots/01-get-all.png)

Endpoint `GET /setups` menangani permintaan untuk memuat seluruh daftar setup yang tersimpan di dalam memori server. Pada Controller, endpoint ini diarahkan ke fungsi `findAll()` di Service. Service mengembalikan seluruh elemen dari array `setups` dalam format JSON dengan status HTTP `200 OK`. Fitur ini digunakan oleh halaman utama frontend untuk menampilkan kartu bento grid secara dinamis.

### 2. Mengambil Detail Setup Berdasarkan ID (GET /setups/:id)

![GET Setup by ID](docs/screenshots/02-get-by-id.png)

Endpoint `GET /setups/:id` digunakan untuk mengambil satu objek data setup tertentu secara spesifik berdasarkan nomor identitas unik (*ID*). Nilai parameter URL `:id` dikonversi menjadi tipe data numerik menggunakan `ParseIntPipe`. Pada Service, pencarian dilakukan menggunakan fungsi array `find()`. Apabila ID ditemukan, server mengembalikan data lengkap setup terkait beserta rincian gear dengan status HTTP `200 OK`.

### 3. Menambahkan Setup Baru (POST /setups)

![POST Create Setup](docs/screenshots/03-post-create.png)

Endpoint `POST /setups` berfungsi untuk menerima payload data setup baru yang dikirimkan oleh pengguna melalui form. Data yang masuk melalui `@Body()` diverifikasi secara otomatis terhadap skema `CreateSetupDto`. Jika data lolos validasi, Service memeriksa ada atau tidaknya duplikasi judul dan nama pemilik. Bila data aman, sistem mengalokasikan ID inkremental baru, melampirkan tanggal pencatatan otomatis (*createdAt*), menyisipkan objek ke dalam array memori, dan mengembalikan respons dengan status HTTP `201 Created`.

### 4. Memperbarui Data Setup (PATCH /setups/:id)

![PATCH Update Setup](docs/screenshots/04-patch-update.png)

Endpoint `PATCH /setups/:id` memfasilitasi pembaruan data secara parsial tanpa harus mengirimkan ulang seluruh atribut objek. Implementasi menggunakan `UpdateSetupDto` yang mewarisi sifat dari `CreateSetupDto` melalui utilitas `PartialType`, sehingga seluruh atribut masukan bersifat opsional. Pada layer Service, objek yang memiliki ID bersangkutan ditemukan posisinya melalui `findIndex()`, kemudian atribut yang diperbarui digabungkan (*merged*) ke dalam data yang sudah ada, menghasilkan respons HTTP `200 OK`.

### 5. Menghapus Data Setup (DELETE /setups/:id)

![DELETE Setup](docs/screenshots/05-delete.png)

Endpoint `DELETE /setups/:id` bertugas menghapus rekaman data setup dari memori berdasarkan ID yang ditentukan. Controller meneruskan parameter ID ke method `remove()` pada Service. Jika ID valid dan ditemukan di dalam daftar, elemen tersebut dihapus menggunakan operasi `splice()`. Server memberikan respons balik berstatus `200 OK` yang menyertakan pesan konfirmasi penghapusan serta salinan data yang berhasil dieliminasi.

### 6. Penanganan Galat Duplikasi Data (ConflictException - Status 409)

![Error ConflictException](docs/screenshots/06-error-conflict.png)

Sebagai implementasi skenario galat pertama, sistem menerapkan pemeriksaan duplikasi data pada proses pembuatan setup baru. Apabila pengguna mengirimkan permintaan `POST /setups` dengan kombinasi judul (*title*) dan nama pemilik (*owner*) yang sudah tercatat sebelumnya, Service secara eksplisit melemparkan `ConflictException`. NestJS secara otomatis mengubah eksepsi tersebut menjadi respons JSON berstandar RFC dengan status HTTP `409 Conflict`, mencegah terjadinya redundansi data di dalam memori.

### 7. Penanganan Galat Data Tidak Ditemukan (NotFoundException - Status 404)

![Error NotFoundException](docs/screenshots/07-error-notfound.png)

Skenario galat kedua diimplementasikan untuk menangani kasus pencarian, pembaruan, atau penghapusan data dengan ID yang tidak valid atau tidak terdaftar di memori (misalnya pemanggilan `GET /setups/999`). Ketika fungsi pencarian menghasilkan nilai *undefined* atau indeks `-1`, Service memicu `NotFoundException` yang memuat pesan kontekstual bahwa ID tersebut tidak ditemukan. Respons dikirimkan ke klien dengan status HTTP `404 Not Found`.

### 8. Validasi Masukan Data Menggunakan DTO dan ValidationPipe (Status 400 Bad Request)

![Error ValidationPipe](docs/screenshots/08-error-validation.png)

Integritas data dijamin melalui penerapan pipa validasi global `ValidationPipe` pada berkas `main.ts` dan aturan dekorator pustaka `class-validator` pada `CreateSetupDto`. Ketika klien mengirimkan payload yang melanggar aturan bisnis (seperti judul kurang dari 3 karakter, nama pemilik kosong, kategori tidak terdaftar dalam whitelist, atau estimasi anggaran bernilai negatif), `ValidationPipe` secara otomatis memotong alur eksekusi dan mengembalikan status HTTP `400 Bad Request` beserta daftar pesan kesalahan yang jelas dan spesifik.

---

## 3. Struktur Arsitektur NestJS dan Alur MVC

Backend aplikasi Setup.ID dirancang mengikuti kaidah arsitektur modular NestJS yang membagi tanggung jawab komponen ke dalam beberapa lapisan:

1. **Entity (`setup.entity.ts`):**  
   Mendefinisikan skema struktur data objek setup yang memuat 14 atribut dengan variasi tipe data berupa `number` (`id`, `estimatedBudget`), `string` (`title`, `owner`, `category`, `machine`, `monitor`, `keyboard`, `mouse`, `desk`), `boolean` (`isCompleted`), dan `Date` (`createdAt`).

2. **Data Transfer Object (`create-setup.dto.ts` & `update-setup.dto.ts`):**  
   Bertindak sebagai kontrak data yang mengatur format, tipe, dan batasan validasi masukan dari klien sebelum diteruskan ke proses bisnis internal.

3. **Controller (`setups.controller.ts`):**  
   Berfungsi menerima permintaan HTTP yang masuk, mengurai parameter URL dan body request, memvalidasi masukan melalui pipa pemrosesan, serta mendelegasikan tugas ke Service. Controller tidak membuat instance Service secara manual melainkan menggunakan prinsip *Dependency Injection* pada konstruktor kelas.

4. **Service (`setups.service.ts`):**  
   Pusat pemrosesan logika bisnis aplikasi (*business logic*), manipulasi array memori, serta pengambilan keputusan penanganan galat (*exception handling*).

5. **Integrasi Client-Server:**  
   Melalui pemanggilan `app.enableCors()` pada berkas `main.ts`, batasan keamanan peramban terhadap perbedaan port lokal (Frontend React pada port 5173 dan Backend NestJS pada port 3000) dapat teratasi, sehingga seluruh alur penambahan, perubahan, dan penghapusan data di antarmuka frontend dapat langsung berinteraksi dengan API secara seketika (*real-time*).

---

# BAB 10 - Implementasi REST API + PostgreSQL + ORM (Prisma)

## 1. Penjelasan Program

Pada tahap pengembangan Bab 10, fondasi backend REST API **Setup.ID** yang sebelumnya menggunakan penyimpanan sementara di memori (*in-memory array*) ditingkatkan agar terhubung secara permanen ke basis data relasional **PostgreSQL** yang di-hosting pada layanan **Supabase** melalui **Prisma ORM**.

Perubahan dilakukan dengan merancang skema model `Setup` di berkas `prisma/schema.prisma`, menerapkan migrasi basis data menggunakan `npx prisma migrate dev`, serta menyediakan `PrismaService` sebagai *provider* global di NestJS. Layer `SetupsService` direfaktor sepenuhnya agar seluruh operasi CRUD (`create`, `findAll`, `findOne`, `update`, `remove`) berkomunikasi langsung ke PostgreSQL melalui Prisma Client **tanpa mengubah satu baris pun kode pada `SetupsController`**. Dengan arsitektur ini, seluruh perubahan data tetap tersimpan secara persisten meskipun server backend dimatikan dan dijalankan ulang (*restart*).

---

## 2. Penjelasan Tahapan dan Bukti Pengujian

### 1. Basis Data PostgreSQL di Supabase dan Tabel `setups`

![Tabel Setups di Supabase](docs/screenshots/bab10-01-supabase-table.png)

Basis data PostgreSQL disiapkan melalui proyek Supabase `setup-id` (region `ap-southeast-1`) dan dikonfigurasi menggunakan variabel lingkungan `DATABASE_URL` (Transaction Pooler port `6543`) serta `DIRECT_URL` (Session Pooler port `5432`) di berkas `.env`. Setelah migrasi dijalankan, tabel `setups` berhasil terbentuk di skema `public` lengkap dengan 14 kolom (`id`, `title`, `owner`, `category`, `estimated_budget`, `is_completed`, `machine`, `monitor`, `keyboard`, `mouse`, `desk`, `other`, `description`, dan `created_at`), serta indeks pada kolom `category` dan data setup yang tersimpan permanen.

### 2. Migrasi Awal Prisma (`npx prisma migrate dev`)

![Status Migrasi Prisma](docs/screenshots/bab10-02-prisma-migrate.png)

Skema model `Setup` pada `prisma/schema.prisma` dikompilasi menjadi berkas migrasi SQL `prisma/migrations/20261208102939_init/migration.sql` dan diterapkan langsung ke PostgreSQL melalui perintah `npx prisma migrate dev`. Verifikasi status migrasi memastikan riwayat migrasi tercatat pada tabel `_prisma_migrations` dan struktur basis data berada dalam kondisi sinkron (*Database schema is up to date!*).

### 3. Uji Operasi Create via Prisma Client (`POST /setups`)

![POST Create Setup Prisma](docs/screenshots/bab10-03-crud-post.png)

Pengiriman permintaan `POST /setups` dengan payload JSON valid diteruskan ke `SetupsService.create()`. Service melakukan pemeriksaan duplikasi judul dan pemilik secara *case-insensitive* menggunakan `prisma.setup.findFirst()`, lalu menyisipkan baris baru ke PostgreSQL melalui `prisma.setup.create()` dan mengembalikan status `201 Created` beserta ID otomatis yang dihasilkan basis data.

### 4. Uji Operasi Update via Prisma Client (`PATCH /setups/:id`)

![PATCH Update Setup Prisma](docs/screenshots/bab10-04-crud-patch.png)

Pengiriman permintaan `PATCH /setups/:id` memverifikasi keberadaan data melalui `prisma.setup.findUnique()` dan memperbarui atribut secara parsial di PostgreSQL melalui `prisma.setup.update()`. Server mengembalikan respons `200 OK` berisi objek data terbaru yang telah tersimpan di basis data.

### 5. Verifikasi Persistensi Data Setelah Server Di-Restart (`GET /setups`)

![GET Setups Setelah Restart Server](docs/screenshots/bab10-05-after-restart.png)

Untuk membuktikan bahwa data tidak lagi bergantung pada memori RAM, server NestJS dihentikan sepenuhnya lalu dijalankan ulang (`npm run start:dev`). Setelah server aktif kembali, pemanggilan `GET /setups` menggunakan `prisma.setup.findMany()` membuktikan bahwa data hasil operasi `POST` dan `PATCH` sebelumnya tetap tersedia dan utuh di PostgreSQL.

### 6. Uji Operasi Delete via Prisma Client (`DELETE /setups/:id`)

![DELETE Setup Prisma](docs/screenshots/bab10-06-crud-delete.png)

Pengiriman permintaan `DELETE /setups/:id` memverifikasi eksistensi data terlebih dahulu (melempar `NotFoundException` jika tidak ditemukan), kemudian menghapus baris secara permanen dari tabel `setups` menggunakan `prisma.setup.delete()` dan mengembalikan konfirmasi berstatus `200 OK`.

### 7. Tampilan Aplikasi Fullstack - Desktop

![Tampilan Desktop Setup.ID](docs/screenshots/bab10-07-desktop.png)

Antarmuka frontend React pada tampilan layar desktop menampilkan tata letak *bento grid*, bilah navigasi, pencarian, dan filter kategori yang terhubung langsung ke REST API NestJS + PostgreSQL (ditandai dengan indikator koneksi aktif pada bagian atas halaman).

### 8. Tampilan Aplikasi Fullstack - Mobile

![Tampilan Mobile Setup.ID](docs/screenshots/bab10-08-mobile.png)

Antarmuka frontend React pada tampilan layar perangkat seluler (*mobile viewport*) menyesuaikan tata letak menjadi satu kolom responsif tanpa *horizontal overflow*, sehingga seluruh fitur eksplorasi, detail gear, penambahan, pengubahan, dan penghapusan setup tetap dapat digunakan dengan nyaman.

---

## 3. Struktur Integrasi Prisma dan Arsitektur Persistensi

Integrasi lapisan basis data pada backend NestJS disusun secara modular agar mudah dipelihara:

1. **Skema dan Migrasi (`prisma/schema.prisma` & `prisma/migrations/`):**  
   Memetakan model TypeScript `Setup` ke tabel PostgreSQL `setups` dengan konvensi penamaan *snake_case*, tipe data `TEXT`, `INTEGER`, `BOOLEAN`, dan `TIMESTAMPTZ(6)`, serta mengaktifkan *Row Level Security* (RLS) pada tabel `public.setups`.

2. **Prisma Provider (`src/prisma/prisma.service.ts` & `src/prisma/prisma.module.ts`):**  
   `PrismaService` mewarisi `PrismaClient` serta mengimplementasikan *lifecycle hook* `OnModuleInit` (`$connect`) dan `OnModuleDestroy` (`$disconnect`), lalu diekspor melalui `@Global() PrismaModule` yang didaftarkan pada `AppModule`.

3. **Pemisahan Tanggung Jawab Controller dan Service:**  
   `SetupsController` tetap bersih dan tidak mengalami perubahan kode karena seluruh kontrak method dan DTO dipertahankan, sementara `SetupsService` sepenuhnya beralih dari manipulasi array in-memory menjadi kueri asinkron Prisma Client ke PostgreSQL Supabase.
