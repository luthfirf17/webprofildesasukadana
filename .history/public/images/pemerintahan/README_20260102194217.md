# 👔 Folder Pemerintahan

## 📂 Folder ini untuk menyimpan:
- Foto Kepala Desa
- Foto Perangkat Desa (Sekretaris, Kaur, Kasi, dll)
- Foto Anggota BPD (Badan Permusyawaratan Desa)

## 📋 Format File:
- **Format**: JPG, PNG, atau WebP
- **Ukuran Rekomendasi**:
  - Kepala Desa: 300x300px (square/persegi)
  - Perangkat Desa: 150x150px (square/persegi)
  - BPD: 150x150px (square/persegi)
- **Nama File**: gunakan huruf kecil dan tanpa spasi
  - Contoh: `kepala-desa.jpg`, `sekretaris-desa.jpg`, `kaur-keuangan.jpg`

## 🎯 Cara Upload:
1. Letakkan foto di folder ini
2. Update path di `src/data/desaData.js`
   ```javascript
   kepalaDesa: {
     foto: '/images/pemerintahan/kepala-desa.jpg',
     ...
   }
   ```

## 💡 Tips:
- Gunakan foto dengan latar belakang yang bersih
- Pastikan wajah terlihat jelas
- Gunakan pencahayaan yang baik
- Compress gambar untuk loading lebih cepat (gunakan tools seperti tinypng.com)
