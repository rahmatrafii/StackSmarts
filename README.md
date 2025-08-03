# StackSmarts

## Description:

Proyek ini adalah platform kuis coding interaktif yang memanfaatkan kecerdasan buatan (AI) untuk membantu para developer menguji dan meningkatkan keterampilan pemrograman mereka secara dinamis dan personal.

### Latar Belakang & Permasalahan

Platform latihan coding saat ini sering kali memiliki bank soal yang statis dan terbatas, terutama untuk teknologi spesifik atau yang kurang populer. Ini menyulitkan pengembang yang ingin menguasai framework niche atau bahasa pemrograman baru, karena mereka tidak bisa mendapatkan latihan yang relevan. Akibatnya, pemahaman mereka tidak terukur secara efektif dan persiapan untuk dunia kerja menjadi kurang optimal.

### Tujuan & Pendekatan

StackSmarts hadir untuk mengatasi masalah ini. Kami menggunakan AI IBM Granite untuk menghasilkan soal-soal kuis yang spesifik, relevan, dan bervariasi.

- Generasi Soal AI: AI kami membuat soal kuis secara otomatis sesuai dengan teknologi (misalnya, React atau java) dan tingkat kesulitan yang dipilih pengguna.

- Sesi Realistis: Setiap kuis dibatasi 10 menit untuk melatih kecepatan dan ketepatan berpikir di bawah tekanan.

- Pembelajaran: Setelah kuis, pengguna menerima skor dan penjelasan untuk setiap jawaban.

Dengan pendekatan ini, StackSmarts menawarkan pengalaman belajar yang dinamis dan personal, membantu pengembang menguasai teknologi apa pun secara lebih efektif.

## Technologies used :

- Next.js — Frontend Framework
  Next.js adalah framework React yang kuat, dipilih karena mendukung Server-Side Rendering (SSR) dan Static Site Generation (SSG). Ini menjamin waktu muat halaman yang cepat dan pengalaman pengguna yang mulus. Ekosistemnya yang matang juga memudahkan pengembangan.

- TypeScript — Bahasa Pemrograman
  Sebagai superset JavaScript, TypeScript dipilih untuk fitur static typing-nya. Ini mencegah banyak runtime error, membuat kode lebih terstruktur, mudah dibaca, dan andal—terutama saat berinteraksi dengan API eksternal seperti Replicate.

- Replicate — Platform AI
  Replicate adalah platform AI yang memungkinkan integrasi model machine learning seperti IBM Granite melalui API. Dengan menggunakan model siap pakai, kami dapat menghemat waktu pengembangan secara signifikan dan fokus pada fitur inti aplikasi.

- Tailwind CSS — CSS Framework
  Tailwind CSS adalah framework berbasis utilitas yang digunakan untuk styling yang cepat, konsisten, dan efisien. Framework ini memungkinkan kami merancang UI responsif langsung dari markup HTML, mempercepat proses pengembangan tanpa terhambat oleh CSS kustom yang rumit.

## Features :

### Pilihan Teknologi dan Level

Fitur ini adalah gerbang utama menuju pengalaman belajar Anda. Pengguna dapat secara spesifik memilih teknologi (misalnya, JavaScript, Python) dan tingkat kesulitan (Mudah, Sedang, Sulit) yang ingin mereka uji.

- Cara Kerja: Setelah Memilih Teknologi dan Level, Pilihan tersebut digunakan untuk menjadi parameter bagi model AI IBM Granite (melalui Replicate) untuk menghasilkan satu set soal yang sepenuhnya baru dan relevan. 

### hasil score dan review soal

Setelah menyelesaikan kuis, pengguna akan langsung disajikan dengan skor akhir mereka dan soal-soal yang baru saja dikerjakan beserta jawaban yang benar dan penjelasan.

- Cara Kerja: Setelah mengerjakan soal akan diarahkan ke Halaman review untuk menampilkan skor total dan soal, baik benar maupun salah, akan ditampilkan kembali bersama dengan penjelasan singkat di bawah soal. Penjelasan ini secara eksplisit merinci jawaban yang benar dan alasan di baliknya.

## Setup instructions :

### persyaratan

- Node.js (Versi 18 atau lebih baru)
- npm atau Yarn
- Git

### Langka-Langkah

1. Kloning Repositori

```
https://github.com/rahmatrafii/StackSmarts.git
cd StackSmarts
```

2. Instalasi Dependensi

```
npm install
# atau
# yarn install
```

3. Konfigurasi Variabel Lingkungan

```
NEXT_PUBLIC_REPLICATE_API_KEY=your_replicate_api_key
```

4.  Menjalankan Aplikasi

```
npm run dev
# atau
# yarn dev
```

## AI Support Explanation

Pada proyek StackSmarts, peran AI bukan sekadar tambahan, melainkan inti dari fungsionalitas utama aplikasi. Kami memanfaatkan model AI IBM Granite melalui platform Replicate untuk secara langsung mengatasi masalah soal kuis yang statis dan terbatas.

AI digunakan untuk:

- Generasi Soal Dinamis: Setiap kali pengguna memulai kuis, aplikasi akan mengirimkan permintaan ke API Replicate yang kemudian memanggil model IBM Granite. Berdasarkan pilihan teknologi dan tingkat kesulitan, AI akan menghasilkan soal-soal kuis yang unik dan relevan secara real-time.

- Dampak Nyata: Penggunaan AI ini berdampak signifikan pada pengalaman pengguna. Dengan memanfaatkan model AI, kami bisa menghasilkan variasi soal yang tak terbatas secara dinamis, sehingga setiap sesi kuis terasa baru dan menantang. AI secara langsung mengubah StackSmarts dari kuis biasa menjadi alat latihan yang adaptif dan personal, meningkatkan efektivitas pembelajaran secara drastis.
