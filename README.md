🛡️ DataSecOps Dashboard
Network Security for Data Engineer Dashboard
Aplikasi web modern berbasis Single Page Application (SPA) yang dirancang khusus untuk tim Data Engineer. Aplikasi ini berfokus pada pemantauan keamanan data (Data Security), pengawasan akses, dan perlindungan pipeline data di lingkungan perusahaan (Enterprise).
Aplikasi ini mengusung desain yang bersih, modern, dan profesional (Light Mode ala Security Operation Center) dan sangat cocok digunakan sebagai prototipe demonstrasi untuk presentasi akademik, sidang, maupun proposal proyek.

🎯 Latar Belakang & Tujuan Proyek
Di era Big Data, peran seorang Data Engineer tidak hanya sebatas membangun saluran data (ETL), tetapi juga harus memastikan bahwa data yang mengalir aman dari ancaman (threats) dan mematuhi regulasi (Data Governance). Proyek ini dibuat untuk mensimulasikan lingkungan DataSecOps (Data Security Operations) dengan tujuan:
1. Membantu memonitor aktivitas akses Data Warehouse untuk mencegah kebocoran data (Data Breach) dan Insider Threats.
2. Mengimplementasikan klasifikasi data berdasarkan tingkat sensitivitas.
3. Memastikan setiap proses ETL (Extract, Transform, Load) tervalidasi keamanannya sebelum dijalankan.

✨ Fitur Utama
Aplikasi ini dibagi menjadi 3 modul utama:

1️⃣ Data Access Monitoring & Threat Detection
Sistem monitoring aktivitas akses database secara real-time.
- Tabel Log Interaktif: Menampilkan log aktivitas lengkap (Waktu, User, IP Address, Database Target).
- Threat Detection Status: Melabeli setiap aktivitas dengan status Normal, Suspicious (Mencurigakan), atau Blocked (Ancaman terdeteksi).
- Filter & Pencarian: Fitur untuk mencari user/database tertentu dan menyaring aktivitas berdasarkan tingkat ancaman.

2️⃣ Data Classification & Access Control
Sistem simulasi tata kelola data (Data Governance) dan pengaturan hak akses.
- Klasifikasi Sensitivitas: Mengelompokkan dataset ke dalam Public, Internal, Confidential, dan Restricted.
- RBAC (Role-Based Access Control) Simulation: Fitur interaktif untuk menyimulasikan tampilan dashboard dari sudut pandang role yang berbeda (System Admin, Data Engineer, Data Analyst, Guest). Dataset yang terkunci tidak akan bisa diakses jika role tidak sesuai.

3️⃣ Secure ETL Pipeline Validator
Fitur validasi keamanan proses ETL untuk mencegah celah keamanan jaringan.
- Visualisasi Arsitektur: Menampilkan alur proses dari Source ke Target (Data Warehouse/Data Lake).
- Security Scanning: Simulasi pemindaian keamanan (Run Security Scan) untuk memvalidasi indikator seperti: Enkripsi TLS 1.3, API Connection, Data Masking, Auth Tokens, dan Backup Validation.

🛠️ Teknologi yang Digunakan
Aplikasi ini dibangun menggunakan stack teknologi web modern yang cepat dan efisien:
- Framework: React.js (via Vite)
- Styling: Tailwind CSS (v4)
- Icons: Lucide React
- Language: JavaScript (JSX)

🚀 Cara Menjalankan Proyek (Getting Started)
Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer lokal Anda:

Prasyarat
Pastikan Anda sudah menginstal Node.js di komputer Anda.

Instalasi & Menjalankan (Run Local)
1. Clone repositori ini ke komputer lokal Anda (atau ekstrak file .zip jika Anda mengunduhnya):
git clone [https://github.com/farhanjanuarizal/datasecops-dashboard.git](https://github.com/farhanjanuarizal/datasecops-dashboard.git)
cd datasecops-dashboard

2. Instal seluruh dependencies (paket yang dibutuhkan) menggunakan NPM:
npm install

3. Jalankan Development Server:
npm run dev

4. Buka Aplikasi:
Buka browser Anda dan kunjungi URL yang muncul di terminal (biasanya http://localhost:5173).

📂 Struktur File Utama
src/App.jsx: Berisi seluruh logika, dummy data, dan komponen UI (Views) dari Dashboard.
src/index.css: Berisi konfigurasi import Tailwind CSS versi 4.
package.json: Daftar library (React, Tailwind, Lucide).
tailwind.config.js & postcss.config.js: File konfigurasi dasar styling.

👨‍💻 Pengembang
Proyek ini dikembangkan oleh Farhan Januarizal sebagai bagian dari tugas/pembelajaran mengenai Keamanan Jaringan (Network Security) untuk Data Engineering.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
