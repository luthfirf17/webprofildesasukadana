# ⚙️ Folder Icons

## 📂 Folder ini untuk menyimpan:
- Custom icons untuk website
- Favicon (icon tab browser)
- App icons (jika dibuat PWA)
- Social media icons custom

## 📋 Format File:
- **Format**: 
  - PNG (untuk icons umum)
  - SVG (untuk kualitas terbaik)
  - ICO (untuk favicon)
- **Ukuran**:
  - Favicon: 32x32px, 16x16px (ico)
  - Icons umum: 64x64px, 128x128px (png)
  - App icon: 192x192px, 512x512px (untuk PWA)

## 🎯 Penggunaan Favicon:
1. Simpan `favicon.ico` di folder `/public/`
2. Update di `index.html`:
   ```html
   <link rel="icon" type="image/x-icon" href="/favicon.ico">
   <link rel="icon" type="image/png" sizes="32x32" href="/images/icons/favicon-32x32.png">
   ```

## 💡 Tips:
- Favicon generator: favicon.io, realfavicongenerator.net
- SVG lebih baik untuk icon yang scalable
- Gunakan icon pack seperti react-icons untuk icon UI (sudah terinstall)
- Folder ini optional jika menggunakan react-icons
