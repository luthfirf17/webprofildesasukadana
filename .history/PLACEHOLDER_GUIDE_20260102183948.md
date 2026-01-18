# Panduan Placeholder Gambar

File ini berisi panduan untuk mengganti gambar placeholder dengan gambar asli desa Anda.

## Lokasi Gambar

Semua gambar harus ditempatkan di folder `public/images/` dengan struktur sebagai berikut:

```
public/images/
├── hero-bg.jpg
├── about-main.jpg
├── struktur-organisasi.png
├── pemerintahan/
├── umkm/
├── wisata/
├── galeri/
├── profil/
└── berita/
```

## Daftar Gambar yang Diperlukan

### 1. Hero Section
- **File**: `public/images/hero-bg.jpg`
- **Ukuran**: 1920x1080px (landscape)
- **Deskripsi**: Gambar pemandangan desa atau foto aerial desa
- **Tips**: Pilih foto dengan pencahayaan bagus, bisa foto landscape/panorama desa

### 2. Tentang Desa
- **File**: `public/images/about-main.jpg`
- **Ukuran**: 800x600px
- **Deskripsi**: Foto yang merepresentasikan desa (bisa kantor desa, gerbang desa, atau aktivitas warga)

### 3. Profil Desa
- **File**: `public/images/profil/desa-overview.jpg`
- **Ukuran**: 800x600px
- **Deskripsi**: Foto overview/gambaran umum desa

### 4. Pemerintahan

#### Kepala Desa
- **File**: `public/images/pemerintahan/kepala-desa.jpg`
- **Ukuran**: 500x500px (square/persegi)
- **Deskripsi**: Foto formal kepala desa dengan latar belakang solid/netral

#### Perangkat Desa
- **Files**: 
  - `public/images/pemerintahan/sekdes.jpg`
  - `public/images/pemerintahan/kaur-umum.jpg`
  - `public/images/pemerintahan/kaur-keuangan.jpg`
  - `public/images/pemerintahan/kaur-perencanaan.jpg`
  - `public/images/pemerintahan/kasi-pemerintahan.jpg`
  - `public/images/pemerintahan/kasi-kesejahteraan.jpg`
  - `public/images/pemerintahan/kasi-pelayanan.jpg`
- **Ukuran**: 300x300px (square)
- **Deskripsi**: Foto formal masing-masing perangkat

#### BPD
- **Files**:
  - `public/images/pemerintahan/ketua-bpd.jpg`
  - `public/images/pemerintahan/wakil-bpd.jpg`
  - `public/images/pemerintahan/sekretaris-bpd.jpg`
- **Ukuran**: 300x300px (square)

#### Struktur Organisasi
- **File**: `public/images/struktur-organisasi.png`
- **Format**: PNG dengan background transparan atau putih
- **Ukuran**: Landscape, minimal 1200px width
- **Deskripsi**: Bagan struktur organisasi pemerintahan desa

### 5. UMKM

- **Files**: 
  - `public/images/umkm/umkm-1.jpg`
  - `public/images/umkm/umkm-2.jpg`
  - `public/images/umkm/umkm-3.jpg`
  - `public/images/umkm/umkm-4.jpg`
  - ... (sesuaikan dengan jumlah UMKM)
- **Ukuran**: 800x600px
- **Deskripsi**: Foto produk UMKM atau tempat usaha
- **Tips**: Pastikan produk terlihat jelas, pencahayaan bagus

### 6. Wisata Religi

- **Files**:
  - `public/images/wisata/wisata-1-1.jpg` (gambar utama wisata 1)
  - `public/images/wisata/wisata-1-2.jpg` (gambar tambahan wisata 1)
  - `public/images/wisata/wisata-2-1.jpg`
  - `public/images/wisata/wisata-3-1.jpg`
  - ... (sesuaikan dengan jumlah destinasi)
- **Ukuran**: 1200x800px (landscape)
- **Deskripsi**: Foto tempat wisata religi (makam, masjid, pesantren, dll)
- **Tips**: Ambil foto dari angle yang bagus, pastikan tempat terlihat bersih dan rapi

### 7. Galeri Kegiatan

- **Files**:
  - `public/images/galeri/galeri-1.jpg`
  - `public/images/galeri/galeri-2.jpg`
  - `public/images/galeri/galeri-3.jpg`
  - ... (minimal 6 foto)
- **Ukuran**: 1000x750px
- **Deskripsi**: Foto berbagai kegiatan desa (gotong royong, pengajian, musyawarah, dll)
- **Tips**: Pilih foto dengan momen yang menarik dan representatif

### 8. Berita (Opsional)

- **Files**:
  - `public/images/berita/berita-1.jpg`
  - `public/images/berita/berita-2.jpg`
  - ... (sesuai kebutuhan)
- **Ukuran**: 800x600px
- **Deskripsi**: Gambar pendukung artikel berita

## Tips Umum Fotografi

1. **Pencahayaan**: Ambil foto di siang hari dengan cahaya natural atau gunakan pencahayaan yang cukup
2. **Komposisi**: Gunakan rule of thirds, pastikan objek utama terlihat jelas
3. **Resolusi**: Gunakan kamera dengan resolusi minimal 8MP
4. **Format**: Simpan dalam format JPG untuk foto, PNG untuk grafis/bagan
5. **Editing**: Lakukan color correction dasar jika diperlukan

## Kompresi Gambar

Setelah foto siap, kompres untuk mempercepat loading website:

**Tools yang direkomendasikan:**
- TinyPNG - https://tinypng.com
- Squoosh - https://squoosh.app
- ImageOptim (Mac) - https://imageoptim.com

**Target ukuran file:**
- Hero images: max 500KB
- Foto profil: max 200KB
- Foto gallery: max 300KB

## Checklist Upload Gambar

Gunakan checklist ini untuk memastikan semua gambar sudah diupload:

- [ ] Hero background (`hero-bg.jpg`)
- [ ] About section (`about-main.jpg`)
- [ ] Profil desa (`profil/desa-overview.jpg`)
- [ ] Struktur organisasi (`struktur-organisasi.png`)
- [ ] Foto kepala desa
- [ ] Foto 7 perangkat desa
- [ ] Foto 3 anggota BPD
- [ ] Foto semua UMKM (sesuai jumlah)
- [ ] Foto semua wisata (sesuai jumlah)
- [ ] Minimal 6 foto galeri
- [ ] Semua gambar sudah dikompres
- [ ] Nama file sesuai dengan yang ada di `desaData.js`

## Konvensi Penamaan File

- Gunakan huruf kecil semua
- Gunakan tanda hubung (-) untuk spasi
- Hindari karakter spesial
- Gunakan nama yang deskriptif

**Contoh:**
- ✅ `wisata-makam-kyai-ahmad.jpg`
- ✅ `umkm-kripik-singkong.jpg`
- ❌ `Foto Wisata 1.jpg`
- ❌ `IMG_20240101.jpg`

---

**Catatan**: Jika ada gambar yang belum tersedia, website akan menampilkan placeholder otomatis. Namun untuk hasil terbaik, pastikan semua gambar sudah tersedia sebelum deployment.
