# Satria Armanda Lubis — Interactive Developer Portfolio

Website portofolio interaktif yang dibangun dengan **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Motion**, **Lenis Smooth Scroll**, serta **Firebase Firestore** untuk fitur penilaian bintang pengunjung secara real-time tanpa login.

---

## Fitur Utama

- **Animasi Masuk `SATZ`**: Layar pembuka animasi tipografi dengan tombol *Skip* dan dukungan `prefers-reduced-motion`.
- **Mode Dwi-Bahasa (`EN / ID`)**: Pengalih bahasa instan di pojok kanan navbar kapsul kaca (*Floating Glass Capsule Navbar*).
- **Tipografi Interaktif & Gradasi**: Judul dengan warna gradasi, efek *clip-path text masking* per kata saat scroll (`GSAP + ScrollTrigger`), *Morphing Typography*, dan *Magnetic Typography*.
- **Interactive Particle Universe + Magnetic Cursor & Gravity**: Latar belakang partikel interaktif yang bereaksi terhadap pergerakan kursor, scroll, serta klik, dipadukan dengan kursor magnetik dan efek tarikan gravitasi pada tombol/kontrol.
- **Liquid Distortion Page Transition**: Efek distorsi cair berbasis SVG `feTurbulence` & `feDisplacementMap` saat berpindah bagian atau mengganti bahasa.
- **Penilaian Bintang Pengunjung (Tanpa Login)**: Pengunjung dapat langsung memberi dan memperbarui rating 1–5 bintang beserta catatan singkat yang tersimpan atomik di **Firebase Firestore**.

---

## Prasyarat (Prerequisites)

Pastikan perangkat Anda sudah terpasang:

1. **Git** — [Download Git](https://git-scm.com/downloads)
2. **Node.js** (disarankan **v20 LTS** atau lebih baru) dan **npm** — [Download Node.js](https://nodejs.org/)

Untuk mengecek versi di terminal:

```bash
git --version
node -v
npm -v
```

---

## Langkah demi Langkah Menjalankan di Localhost

### 1. Clone Repository

Buka terminal / Command Prompt / Git Bash, lalu clone repository ini dan masuk ke folder proyek:

```bash
git clone <URL_REPOSITORY_ANDA>
cd <NAMA_FOLDER_REPO>
```

> **Catatan:** Ganti `<URL_REPOSITORY_ANDA>` dengan URL repo GitHub/Git Anda (misalnya `https://github.com/username/nama-repo.git`) dan `<NAMA_FOLDER_REPO>` dengan nama direktori hasil clone.

---

### 2. Install Dependencies

Jalankan perintah berikut untuk mengunduh seluruh library yang dibutuhkan (`react`, `gsap`, `lenis`, `motion`, `firebase`, `tailwindcss`, dll.):

```bash
npm install
```

Tunggu hingga proses instalasi `node_modules` selesai tanpa error.

---

### 3. Siapkan File Environment (Opsional)

Salin `.env.example` menjadi `.env` jika Anda ingin menambahkan variabel environment lokal:

```bash
# macOS / Linux / Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

---

### 4. Konfigurasi Firebase Firestore (Untuk Fitur Penilaian Bintang)

Proyek ini sudah menyertakan `firebase-applet-config.json` yang terhubung ke database Firestore aplikasi.

Jika Anda ingin menggunakan **proyek Firebase milik sendiri**:
1. Buat proyek baru di [Firebase Console](https://console.firebase.google.com/) dan aktifkan **Cloud Firestore**.
2. Salin konfigurasi Web App Firebase Anda ke file `firebase-applet-config.json` (pastikan `projectId`, `appId`, `apiKey`, `authDomain`, dan `firestoreDatabaseId` terisi sesuai database Anda).
3. Deploy aturan keamanan `firestore.rules` ke proyek Firebase Anda menggunakan Firebase CLI:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy --only firestore:rules
   ```

---

### 5. Jalankan Development Server (`localhost:3000`)

Jalankan perintah berikut:

```bash
npm run dev
```

Setelah server berjalan, buka browser dan akses:

```text
http://localhost:3000
```

Untuk menghentikan server kapan saja, tekan **`Ctrl + C`** di terminal.

---

## Perintah Tambahan (Verifikasi & Build Produksi)

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run dev` | Menjalankan server development di `http://localhost:3000` |
| `npm run lint` | Menjalankan pengecekan tipe TypeScript (`tsc --noEmit`) |
| `npx eslint firestore.rules` | Memvalidasi aturan keamanan Firestore |
| `npm run build` | Membuild bundle produksi ke folder `dist/` |
| `npm run preview` | Menjalankan pratinjau hasil build produksi secara lokal |

---

## Struktur Direktori Utama

```text
├── public/videos/              # Video & poster banner Hero
├── src/
│   ├── components/             # Komponen UI, animasi GSAP/Motion, ParticleUniverse, MagneticCursor, StarRatingSection
│   ├── data/                   # Data studi kasus & tech stack
│   ├── i18n/                   # Kamus bahasa Inggris & Indonesia (EN/ID)
│   ├── firebase.ts             # Inisialisasi Firebase SDK & transaksi rating Firestore
│   ├── App.tsx                 # Layout utama, Lenis smooth scroll, & liquid transition
│   └── index.css               # Konfigurasi Tailwind v4 & token tema
├── firebase-applet-config.json # Konfigurasi klien Firebase
├── firebase-blueprint.json     # Blueprint skema koleksi Firestore
├── firestore.rules             # Aturan keamanan Firestore
└── package.json                # Daftar dependensi & skrip npm
```

---

## Troubleshooting

- **Port `3000` sudah digunakan**: Tutup aplikasi lain yang memakai port `3000` atau jalankan dengan port lain:
  ```bash
  npx vite --port=3001 --host=0.0.0.0
  ```
- **Error saat `npm install`**: Pastikan Node.js versi **20+** sudah terpasang, lalu hapus `node_modules` dan jalankan ulang `npm install`.
- **Rating bintang gagal disimpan di localhost**: Pastikan koneksi internet aktif dan `firebase-applet-config.json` mengarah ke database Firestore yang rules-nya sudah ter-deploy (`firestore.rules`).
