# 📸 Folder Galeri

## 📂 Folder ini untuk menyimpan:
- Foto kegiatan desa
- Foto acara/event
- Foto pembangunan infrastruktur
- Foto gotong royong
- Foto dokumentasi lainnya

## 📋 Format File:
- **Format**: JPG, PNG, atau WebP
- **Ukuran Rekomendasi**: 400x300px (landscape/horizontal)
- **Nama File**: gunakan format `kategori-deskripsi-tahun.jpg`
  - Contoh: `kegiatan-17-agustus-2024.jpg`, `pembangunan-jalan-2024.jpg`

## 🎯 Cara Upload:
1. Letakkan foto di folder ini
2. Update data di `src/data/desaData.js`
   ```javascript
   galeriData: [
     {
       judul: "Perayaan 17 Agustus",
       gambar: "/images/galeri/kegiatan-17-agustus-2024.jpg",
       kategori: "kegiatan",
       ...
     }
   ]
   ```

## 💡 Tips:
- Gunakan nama file yang deskriptif
- Sertakan tahun untuk dokumentasi
- Foto landscape lebih baik untuk web
- Capture momen penting dalam kegiatan
- Compress gambar untuk loading cepat
- Buat sub-folder berdasarkan kategori jika perlu
