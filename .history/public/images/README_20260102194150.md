# 📁 Struktur Folder Assets

Folder ini berisi semua asset gambar yang digunakan dalam website Desa Sukadana.

## 📂 Struktur Folder:

```
/public/images/
├── 📁 pemerintahan/     → Foto Kepala Desa, Perangkat, BPD
├── 📁 umkm/             → Foto produk & usaha UMKM
├── 📁 wisata/           → Foto tempat wisata religi
├── 📁 galeri/           → Foto kegiatan & dokumentasi desa
├── 📁 profil/           → Foto panorama, kantor desa, landmarks
├── 📁 logo/             → Logo desa, lambang, logo partner
├── 📁 icons/            → Custom icons, favicon
└── 📁 hero/             → Background images untuk hero section
```

## 🎯 Panduan Umum:

### Format File yang Direkomendasikan:
- **JPG**: Untuk foto dengan banyak warna (landscape, portrait)
- **PNG**: Untuk logo, icon (support transparency)
- **WebP**: Format modern, ukuran 25-35% lebih kecil dari JPG
- **SVG**: Untuk logo & icon (scalable, tidak pecah di zoom)

### Ukuran File:
- **Target**: < 200KB per gambar
- **Maksimal**: 500KB per gambar
- **Hero Images**: < 500KB (sudah di-compress)

### Tools Compression:
- **TinyPNG**: https://tinypng.com (JPG & PNG)
- **Squoosh**: https://squoosh.app (semua format, termasuk WebP)
- **ImageOptim**: https://imageoptim.com (Mac app)
- **Compressor.io**: https://compressor.io

### Naming Convention:
- Gunakan huruf kecil semua
- Pisahkan dengan dash `-` bukan underscore `_`
- Deskriptif dan jelas
- Contoh: `kepala-desa.jpg`, `keripik-singkong.jpg`

## 🚀 Cara Update Gambar:

### 1. Upload Gambar:
Letakkan file di folder yang sesuai

### 2. Update Data:
Edit file `src/data/desaData.js` dan ubah path gambar:

```javascript
// Contoh untuk foto Kepala Desa
kepalaDesa: {
  nama: "...",
  foto: "/images/pemerintahan/kepala-desa.jpg", // ← Update path di sini
}

// Contoh untuk UMKM
umkmData: [
  {
    nama: "Keripik Singkong",
    gambar: "/images/umkm/makanan-keripik-singkong.jpg", // ← Update path
  }
]
```

### 3. Path Reference:
- ✅ Benar: `/images/pemerintahan/foto.jpg`
- ❌ Salah: `images/pemerintahan/foto.jpg`
- ❌ Salah: `./images/pemerintahan/foto.jpg`
- ❌ Salah: `/public/images/pemerintahan/foto.jpg`

Path harus dimulai dengan `/images/` (tanpa `/public/`)

## 📊 Optimasi Loading:

### Lazy Loading:
Semua gambar sudah menggunakan lazy loading otomatis

### Progressive Image:
1. Buat versi thumbnail (100px width)
2. Load thumbnail dulu, kemudian full image
3. Gunakan blur placeholder

### WebP Support:
```html
<picture>
  <source srcset="/images/hero/hero-bg.webp" type="image/webp">
  <img src="/images/hero/hero-bg.jpg" alt="Hero">
</picture>
```

## 🎨 Design Guidelines:

### Aspect Ratio yang Digunakan:
- **Square (1:1)**: 300x300px, 150x150px → Foto profil
- **Landscape (4:3)**: 400x300px → Card images
- **Wide (16:9)**: 1920x1080px → Hero backgrounds
- **Portrait (3:4)**: 300x400px → Optional

### Color Scheme:
Sesuaikan dengan tema website:
- Primary: Coklat (#b8895a)
- Secondary: Cream (#f5e8d3)
- Accent: Hijau (#567d52)

## 📝 Checklist Sebelum Upload:

- [ ] File sudah di-compress
- [ ] Ukuran file < 500KB
- [ ] Nama file mengikuti convention
- [ ] Aspect ratio sesuai kebutuhan
- [ ] Foto tidak blur/pecah
- [ ] Tidak ada watermark yang mengganggu
- [ ] Tidak ada informasi sensitif/privasi
- [ ] Path sudah di-update di desaData.js

## ❓ FAQ:

**Q: Gambar tidak muncul?**
A: Pastikan path benar (`/images/folder/file.jpg`) dan file sudah di folder yang tepat

**Q: Gambar loading lambat?**
A: Compress gambar dengan TinyPNG atau convert ke WebP

**Q: Bisa pakai link eksternal?**
A: Bisa, tapi tidak direkomendasikan (bergantung koneksi & server lain)

**Q: Ukuran ideal gambar?**
A: Ikuti rekomendasi di README masing-masing folder

**Q: Format terbaik?**
A: WebP untuk modern browsers, JPG sebagai fallback

---

**Catatan**: Baca README.md di setiap folder untuk panduan spesifik!
