# Website Profile Desa Sukadana

Template website profile modern untuk Desa Sukadana, Kecamatan Pagerageung, Kabupaten Tasikmalaya. Dibangun dengan React, Vite, dan TailwindCSS.

## 🎨 Fitur

- ✅ Desain modern dengan kombinasi warna coklat, cream, dan hijau
- ✅ Responsive di semua perangkat (mobile, tablet, desktop)
- ✅ Animasi halus menggunakan Framer Motion
- ✅ Halaman Profil Desa dengan visi & misi
- ✅ Katalog UMKM dengan filter kategori
- ✅ Wisata Religi dengan detail lengkap
- ✅ Struktur Pemerintahan Desa
- ✅ Galeri kegiatan dengan filter
- ✅ Formulir kontak dengan validasi
- ✅ Integrasi Google Maps
- ✅ SEO Friendly

## 📁 Struktur Folder

```
webdesa/
├── public/
│   ├── images/
│   │   ├── hero-bg.jpg              # [GANTI] Gambar hero section
│   │   ├── about-main.jpg           # [GANTI] Gambar tentang desa
│   │   ├── struktur-organisasi.png  # [GANTI] Bagan struktur organisasi
│   │   ├── pemerintahan/
│   │   │   ├── kepala-desa.jpg     # [GANTI] Foto kepala desa
│   │   │   ├── sekdes.jpg          # [GANTI] Foto sekretaris desa
│   │   │   └── ...                 # [GANTI] Foto perangkat desa lainnya
│   │   ├── umkm/
│   │   │   ├── umkm-1.jpg          # [GANTI] Foto produk UMKM
│   │   │   └── ...
│   │   ├── wisata/
│   │   │   ├── wisata-1-1.jpg      # [GANTI] Foto wisata
│   │   │   └── ...
│   │   ├── galeri/
│   │   │   ├── galeri-1.jpg        # [GANTI] Foto kegiatan
│   │   │   └── ...
│   │   ├── profil/
│   │   │   └── desa-overview.jpg   # [GANTI] Foto desa
│   │   └── berita/
│   │       └── berita-1.jpg        # [GANTI] Gambar berita
│   └── favicon.svg
├── src/
│   ├── assets/                      # Asset tambahan (opsional)
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── UI/
│   │   │   ├── SectionTitle.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Button.jsx
│   │   │   └── StatCard.jsx
│   │   └── Home/
│   │       ├── HeroSection.jsx
│   │       ├── AboutSection.jsx
│   │       ├── WisataSection.jsx
│   │       ├── UMKMSection.jsx
│   │       ├── PemerintahanSection.jsx
│   │       ├── GaleriSection.jsx
│   │       ├── LayananSection.jsx
│   │       └── CTASection.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── UMKMPage.jsx
│   │   ├── WisataPage.jsx
│   │   ├── PemerintahanPage.jsx
│   │   ├── GaleriPage.jsx
│   │   └── KontakPage.jsx
│   ├── data/
│   │   └── desaData.js             # ⚠️ PENTING: Edit file ini dengan data desa Anda
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Instalasi & Cara Menjalankan

### 1. Prasyarat
Pastikan sudah terinstall:
- Node.js (versi 16 atau lebih baru)
- npm atau yarn

### 2. Install Dependencies

```bash
# Masuk ke folder project
cd webdesa

# Install semua dependencies
npm install
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Website akan berjalan di `http://localhost:5173`

### 4. Build untuk Production

```bash
npm run build
```

File hasil build akan tersimpan di folder `dist/`

### 5. Preview Production Build

```bash
npm run preview
```

## ⚙️ Konfigurasi & Kustomisasi

### 1. Edit Data Desa (WAJIB!)

Buka file `src/data/desaData.js` dan ganti semua nilai yang ditandai dengan `[GANTI: ...]`

**Data yang harus diisi:**
- ✏️ Informasi dasar desa (nama, alamat, kontak)
- ✏️ Visi & Misi desa
- ✏️ Statistik desa (jumlah penduduk, luas wilayah, dll)
- ✏️ Data pemerintahan (kepala desa & perangkat)
- ✏️ Data UMKM
- ✏️ Data wisata religi
- ✏️ Data galeri kegiatan
- ✏️ Koordinat Google Maps

### 2. Tambahkan Gambar

**Letakkan gambar di folder yang sesuai:**

```
public/images/
├── hero-bg.jpg                 # Gambar hero (1920x1080px recommended)
├── about-main.jpg              # Gambar profil desa (800x600px)
├── struktur-organisasi.png     # Bagan struktur (landscape)
├── pemerintahan/
│   ├── kepala-desa.jpg        # Foto formal (500x500px square)
│   ├── sekdes.jpg
│   └── ... (foto perangkat lainnya)
├── umkm/
│   ├── umkm-1.jpg             # Foto produk (800x600px)
│   └── ...
├── wisata/
│   ├── wisata-1-1.jpg         # Foto wisata (1200x800px)
│   └── ...
├── galeri/
│   ├── galeri-1.jpg           # Foto kegiatan (1000x750px)
│   └── ...
└── profil/
    └── desa-overview.jpg       # Foto overview desa
```

**Tips Gambar:**
- Gunakan format JPG untuk foto (ukuran lebih kecil)
- Gunakan format PNG untuk logo/icon
- Kompres gambar agar loading lebih cepat
- Recommended tools: TinyPNG, Squoosh, ImageOptim

### 3. Ubah Warna (Opsional)

Edit file `tailwind.config.js` untuk mengubah palet warna:

```javascript
colors: {
  primary: { ... },   // Warna coklat
  cream: { ... },     // Warna cream
  forest: { ... },    // Warna hijau
}
```

### 4. Ubah Font (Opsional)

Edit file `index.html` dan `tailwind.config.js` untuk mengganti font:

```javascript
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  heading: ['Playfair Display', 'serif'],
  body: ['Nunito', 'sans-serif'],
}
```

## 📝 Cara Menggunakan Template

### Langkah 1: Persiapan Data

1. Kumpulkan semua informasi desa:
   - Profil lengkap desa
   - Data pemerintahan
   - Data UMKM
   - Data wisata
   - Foto-foto kegiatan

2. Siapkan foto berkualitas baik:
   - Foto kepala desa & perangkat
   - Foto produk UMKM
   - Foto destinasi wisata
   - Foto kegiatan desa

### Langkah 2: Edit Data

1. Buka `src/data/desaData.js`
2. Ganti semua nilai `[GANTI: ...]` dengan data aktual
3. Sesuaikan jumlah item (UMKM, wisata, dll) sesuai kebutuhan

### Langkah 3: Upload Gambar

1. Letakkan semua gambar di folder `public/images/` sesuai kategori
2. Pastikan nama file sama dengan yang ada di `desaData.js`

### Langkah 4: Kustomisasi (Opsional)

1. Sesuaikan warna jika diperlukan
2. Ubah teks footer
3. Tambah/kurangi section sesuai kebutuhan

### Langkah 5: Testing

1. Jalankan `npm run dev`
2. Cek semua halaman
3. Pastikan gambar muncul dengan benar
4. Test responsiveness di berbagai ukuran layar

### Langkah 6: Deploy

1. Build project: `npm run build`
2. Upload folder `dist/` ke hosting Anda
3. Konfigurasi domain

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy
```

### Manual (cPanel/FTP)

1. Build project: `npm run build`
2. Upload semua isi folder `dist/` ke public_html
3. Pastikan file `.htaccess` sudah ada untuk routing

## 🛠️ Troubleshooting

### Gambar tidak muncul
- Pastikan path gambar benar
- Cek nama file (case-sensitive)
- Pastikan gambar ada di folder `public/images/`

### Error saat install
```bash
# Hapus folder node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install
```

### Error saat build
- Pastikan semua import statement benar
- Cek console untuk detail error
- Pastikan tidak ada sintaks error di file JSX

## 📚 Teknologi yang Digunakan

- **React 18** - Library JavaScript
- **Vite** - Build tool & dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **React Icons** - Icon library

## 📞 Support

Jika ada pertanyaan atau kendala:
1. Baca dokumentasi dengan teliti
2. Cek file `desaData.js` untuk contoh pengisian data
3. Lihat komentar `[GANTI: ...]` di setiap file

## � Deploy ke Production

Proyek ini siap deploy menggunakan Docker. Ikuti langkah berikut:

### Persyaratan
- Docker & Docker Compose terinstall
- Domain (e.g., infodesasukadana.com) di-point ke IP VPS

### Langkah Deploy
1. **Clone Repository**:
   ```
   git clone https://github.com/luthfirf17/webprofildesasukadana
   cd webprofildesasukadana
   ```

2. **Build & Run dengan Docker Compose**:
   ```
   docker-compose up -d --build
   ```
   Atau manual:
   ```
   docker build -t webdesa:latest .
   docker run -d -p 8080:80 --name webdesa-container webdesa:latest
   ```

3. **Setup Nginx Reverse Proxy** (di VPS):
   - Install Nginx
   - Buat file `/etc/nginx/sites-available/infodesasukadana.com`:
     ```
     server {
         listen 80;
         server_name infodesasukadana.com www.infodesasukadana.com;
         
         location / {
             proxy_pass http://localhost:8080;
             proxy_set_header Host $host;
             proxy_set_header X-Real-IP $remote_addr;
         }
     }
     ```
   - Aktifkan: `sudo ln -s /etc/nginx/sites-available/infodesasukadana.com /etc/nginx/sites-enabled/`
   - Reload: `sudo systemctl reload nginx`

4. **Setup SSL**:
   ```
   sudo apt install certbot python3-certbot-nginx -y
   sudo certbot --nginx -d infodesasukadana.com -d www.infodesasukadana.com
   ```

5. **Akses Website**:
   - HTTP: `http://infodesasukadana.com`
   - HTTPS: `https://infodesasukadana.com`

### Update Proyek
```
git pull origin main
docker-compose down
docker-compose up -d --build
```

## �📄 Lisensi

Template ini dibuat khusus untuk Desa Sukadana. Silakan gunakan dan modifikasi sesuai kebutuhan.

---

**Dibuat dengan ❤️ untuk Desa Sukadana**
*Tim KKN 68 Sukadana - 2026*
