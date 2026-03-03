# Frontend Vue – BTS Sulthon

Project ini merupakan aplikasi frontend katalog produk yang saya kerjakan sebagai bagian dari proses recruitment. Fokus utama dalam pengerjaan adalah arsitektur yang rapi, komponen reusable, serta pengalaman pengguna yang responsif dan konsisten.

Aplikasi mencakup autentikasi, daftar produk dengan pencarian dan pagination, serta form untuk menambahkan produk baru.

---

## Demo

Sebagai pendukung penilaian, saya menyertakan video hasil pengerjaan dengan nama:

**Screencast from 03-03-26 16:02:02**

Video tersebut memperlihatkan alur login, eksplorasi produk, pencarian, pagination, serta proses penambahan produk baru.

---

## Tech Stack

| Layer            | Teknologi               |
| ---------------- | ----------------------- |
| Framework        | Vue 3 (Composition API) |
| Build Tool       | Vite 7                  |
| State Management | Pinia                   |
| Routing          | Vue Router 4            |
| Styling          | Tailwind CSS 4          |
| HTTP Client      | Axios                   |
| API              | Platzi Fake Store API   |

---

## Struktur Project


```
src/
├── api/
│   ├── axios.js
│   ├── auth.js
│   └── products.js
├── assets/
│   └── main.css
├── components/
│   ├── icons/
│   │   └── index.js
│   ├── AppInput.vue
│   ├── AppPagination.vue
│   ├── AppToast.vue
│   ├── ProductCard.vue
│   └── ProductCardSkeleton.vue
├── composables/
│   ├── useDebounce.js
│   └── useToast.js
├── router/
│   └── index.js
├── stores/
│   ├── auth.js
│   └── products.js
├── views/
│   ├── LoginView.vue
│   ├── ProductsView.vue
│   └── AddProductView.vue
├── App.vue
└── main.js
```

Beberapa bagian seperti pagination, toast, dan debounce dibuat reusable agar bisa digunakan kembali tanpa duplikasi logic.

---

## Requirement

Pastikan sudah terpasang:

* Node.js versi 18 atau lebih baru
* npm versi 9 atau lebih baru

---

## Instalasi dan Menjalankan Aplikasi

1. Clone repository

```bash
git clone <url-repository-anda>
cd fe-bts-sulthon
```

2. Install dependensi

```bash
npm install
```

3. Jalankan development server

```bash
npm run dev
```

Aplikasi dapat diakses melalui:

```
http://localhost:5173
```

---

## Build Production

Untuk membuat build production:

```bash
npm run build
```

Hasil build akan tersedia di folder `dist/`.

Untuk preview hasil build secara lokal:

```bash
npm run preview
```

---

## Kredensial Demo

API menggunakan Platzi Fake Store API. Gunakan salah satu akun berikut:

| Email                                   | Password |
| --------------------------------------- | -------- |
| [john@mail.com](mailto:john@mail.com)   | changeme |
| [maria@mail.com](mailto:maria@mail.com) | 12345    |

---

## Fitur Utama

### 1. Autentikasi

* Form login dengan validasi email dan password
* Navigation guard untuk membatasi akses halaman tertentu
* Redirect otomatis berdasarkan status login
* Token disimpan di localStorage
* Axios interceptor untuk menyisipkan token ke setiap request
* Logout otomatis ketika menerima respons 401 dari API

---

### 2. Katalog Produk

* Menampilkan produk dalam grid responsif
* Skeleton loader saat data awal dimuat
* Menampilkan gambar, nama, harga, dan kategori
* Fallback jika gambar tidak tersedia
* Pencarian sisi klien dengan debounce 400ms
* Pagination sisi klien dengan ellipsis otomatis
* Update state yang reaktif tanpa reload halaman

Pagination dan pencarian dilakukan di sisi klien karena endpoint API tidak menyediakan pagination bawaan.

---

### 3. Tambah Produk

* Hanya dapat diakses setelah login
* Field: judul, harga, kategori, deskripsi, URL gambar
* Validasi:

  * Judul wajib diisi dan maksimal 150 karakter
  * Harga harus angka positif
  * Kategori wajib dipilih
  * URL gambar harus format HTTP/HTTPS yang valid jika diisi
* Preview gambar secara langsung
* Produk yang ditambahkan langsung muncul di daftar
* Notifikasi sukses dan error menggunakan sistem toast

