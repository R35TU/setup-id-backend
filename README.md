<div align="center">

# TUGAS PRAKTIKUM PEMROGRAMAN WEB
## BAB 9: NESTJS DASAR & ARSITEKTUR STRUKTUR MVC
### Pembangunan Fondasi Backend REST API Setup.ID Menggunakan In-Memory CRUD, Validasi DTO, dan Exception Handling

<br>

<img src="assets/logo.png" width="140" alt="Logo Telkom University Purwokerto">

<br>
<br>

**Disusun Oleh :**

**Muhammad Restu Aditya / 103122400022**  
**SE-08-01**

<br>

**Asisten Praktikum :**  
Abu Abdirrahman Humaid Al-Atsary  
Hamka Zainul Ardhi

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
