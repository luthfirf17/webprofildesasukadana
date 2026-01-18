/**
 * ============================================
 * DATA INFORMASI DESA SUKADANA
 * ============================================
 * 
 * PETUNJUK PENGGUNAAN:
 * Ganti semua nilai yang ditandai dengan [GANTI: ...] 
 * dengan informasi yang sesuai dengan desa Anda.
 * 
 * Untuk gambar, letakkan file di folder /src/assets/images/
 * dan update path-nya sesuai dengan nama file Anda.
 */

export const desaInfo = {
  // ============================================
  // INFORMASI DASAR DESA
  // ============================================
  nama: "Sukadana",
  kecamatan: "Pagerageung",
  kabupaten: "Tasikmalaya",
  provinsi: "Jawa Barat",
  kodePos: "46413",
  
  // [GANTI: Sesuaikan dengan slogan/tagline desa Anda]
  tagline: "Desa Asri Penuh Berkah",
  
  // [GANTI: Deskripsi singkat desa untuk hero section]
  deskripsiSingkat: "Desa Sukadana terletak di wilayah utara Kabupaten Tasikmalaya, sebuah desa asri yang dikelilingi oleh keindahan alam pegunungan dan kental dengan nuansa religi serta kearifan lokal Sunda.",
  
  // [GANTI: Deskripsi lengkap profil desa]
  deskripsiLengkap: `Desa Sukadana adalah sebuah desa yang terletak di Kecamatan Pagerageung, Kabupaten Tasikmalaya, Provinsi Jawa Barat. Desa ini terletak di wilayah utara Kabupaten Tasikmalaya dan berbatasan langsung dengan Kabupaten Ciamis di beberapa bagian wilayah kecamatan.

Dengan kontur wilayah yang berbukit dan didominasi oleh lahan pertanian serta perkebunan, Desa Sukadana menawarkan pemandangan alam yang asri dan udara yang sejuk. Mayoritas penduduknya adalah masyarakat suku Sunda yang memegang teguh nilai-nilai keagamaan dan gotong royong.

Sebagian besar warga bekerja sebagai petani dan buruh tani, dengan sektor pertanian (padi sawah dan palawija) menjadi tulang punggung ekonomi utama keluarga di desa ini.`,

  // ============================================
  // STATISTIK DESA
  // ============================================
  statistik: {
    // [GANTI: Sesuaikan angka dengan data aktual desa]
    jumlahPenduduk: "3.850",
    jumlahKK: "1.125",
    luasWilayah: "485", // dalam hektar
    jumlahRT: "24",
    jumlahRW: "8",
    jumlahDusun: "4",
  },

  // ============================================
  // VISI & MISI DESA
  // ============================================
  // [GANTI: Sesuaikan dengan visi misi desa Anda]
  visi: "Terwujudnya Desa Sukadana yang Religius, Mandiri, dan Sejahtera Berbasis Pertanian dan Wisata Religi",
  
  misi: [
    "Meningkatkan kualitas pelayanan publik dan tata kelola pemerintahan desa yang transparan dan akuntabel",
    "Mengembangkan potensi ekonomi masyarakat melalui pemberdayaan UMKM dan sektor pertanian",
    "Melestarikan dan mengembangkan potensi wisata religi sebagai destinasi unggulan",
    "Meningkatkan kualitas infrastruktur desa untuk mendukung aktivitas ekonomi dan sosial masyarakat",
    "Memperkuat nilai-nilai keagamaan dan kearifan lokal dalam kehidupan bermasyarakat",
  ],

  // ============================================
  // WILAYAH ADMINISTRASI
  // ============================================
  // [GANTI: Sesuaikan dengan dusun/kampung yang ada di desa]
  dusun: [
    {
      nama: "Dusun Ambarayah",
      ketua: "[GANTI: Nama Ketua Dusun]",
      jumlahRT: 6,
      jumlahRW: 2,
    },
    {
      nama: "Dusun Cikijing",
      ketua: "[GANTI: Nama Ketua Dusun]",
      jumlahRT: 6,
      jumlahRW: 2,
    },
    {
      nama: "Dusun Cimanglid",
      ketua: "[GANTI: Nama Ketua Dusun]",
      jumlahRT: 6,
      jumlahRW: 2,
    },
    {
      nama: "Dusun Sukadana",
      ketua: "[GANTI: Nama Ketua Dusun]",
      jumlahRT: 6,
      jumlahRW: 2,
    },
  ],

  // ============================================
  // KONTAK & LOKASI
  // ============================================
  kontak: {
    // Alamat lengkap kantor desa
    alamat: "Jl. Raya Pagerageung No.181, Sukadana, Kec. Pagerageung, Kabupaten Tasikmalaya, Jawa Barat 46413",
    
    // [GANTI: Nomor telepon kantor desa]
    telepon: "(0265) XXXXXXX",
    
    // [GANTI: Nomor WhatsApp untuk kontak (format: 628123456789 tanpa tanda + atau spasi)]
    whatsapp: "628123456789",
    
    // [GANTI: Email resmi desa]
    email: "desa.sukadana@tasikmalayakab.go.id",
    
    // Koordinat lokasi untuk Google Maps
    koordinat: {
      lat: -7.3166,
      lng: 108.2833,
    },
    
    // Link Google Maps
    googleMapsLink: "https://maps.app.goo.gl/NnQVWALyG9GW4xuF6",
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.123456789!2d108.2833!3d-7.3166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTknMDAuMCJTIDEwOMKwMTcnMDAuMCJF!5e0!3m2!1sid!2sid!4v1234567890!5m2!1sid!2sid",
  },

  // ============================================
  // JAM OPERASIONAL
  // ============================================
  // [GANTI: Sesuaikan jam operasional kantor desa]
  jamOperasional: {
    senin: "08:00 - 16:00",
    selasa: "08:00 - 16:00",
    rabu: "08:00 - 16:00",
    kamis: "08:00 - 16:00",
    jumat: "08:00 - 11:30",
    sabtu: "Tutup",
    minggu: "Tutup",
  },

  // ============================================
  // SOSIAL MEDIA
  // ============================================
  // [GANTI: Link sosial media desa]
  sosialMedia: {
    facebook: "https://facebook.com/desasukadana",
    instagram: "https://instagram.com/desasukadana",
    youtube: "https://youtube.com/@desasukadana",
    twitter: "",
  },
};

// ============================================
// DATA PEMERINTAHAN DESA
// ============================================
export const pemerintahan = {
  // ============================================
  // KEPALA DESA
  // ============================================
  kepalaDesa: {
    nama: "Aang Kusniadi",
    jabatan: "Kepala Desa",
    // [GANTI: Path foto kepala desa - letakkan di /src/assets/images/pemerintahan/]
    foto: "/images/pemerintahan/aangkusniadikepaladesa.png",
    periodeMulai: "2020", // [GANTI: Tahun mulai menjabat]
    periodeSelesai: "2026", // [GANTI: Tahun selesai menjabat]
    // [GANTI: Biodata singkat kepala desa]
    biodata: "Bapak Aang Kusniadi adalah Kepala Desa Sukadana yang dikenal aktif menggerakkan masyarakat dalam kegiatan gotong royong, terutama untuk pembangunan infrastruktur desa dan pengembangan wisata religi.",
    // [GANTI: Nomor kontak kepala desa (opsional)]
    kontak: "",
  },

  // ============================================
  // PERANGKAT DESA
  // ============================================
  // [GANTI: Sesuaikan dengan struktur perangkat desa Anda]
  perangkatDesa: [
    {
      nama: "[GANTI: Nama Sekretaris Desa]",
      jabatan: "Sekretaris Desa",
      foto: "/images/pemerintahan/sekdes.jpg",
      nip: "[GANTI: NIP jika ada]",
    },
    {
      nama: "[GANTI: Nama Kaur Umum]",
      jabatan: "Kaur Tata Usaha dan Umum",
      foto: "/images/pemerintahan/kaur-umum.jpg",
      nip: "",
    },
    {
      nama: "[GANTI: Nama Kaur Keuangan]",
      jabatan: "Kaur Keuangan",
      foto: "/images/pemerintahan/kaur-keuangan.jpg",
      nip: "",
    },
    {
      nama: "[GANTI: Nama Kaur Perencanaan]",
      jabatan: "Kaur Perencanaan",
      foto: "/images/pemerintahan/kaur-perencanaan.jpg",
      nip: "",
    },
    {
      nama: "[GANTI: Nama Kasi Pemerintahan]",
      jabatan: "Kasi Pemerintahan",
      foto: "/images/pemerintahan/kasi-pemerintahan.jpg",
      nip: "",
    },
    {
      nama: "[GANTI: Nama Kasi Kesejahteraan]",
      jabatan: "Kasi Kesejahteraan",
      foto: "/images/pemerintahan/kasi-kesejahteraan.jpg",
      nip: "",
    },
    {
      nama: "[GANTI: Nama Kasi Pelayanan]",
      jabatan: "Kasi Pelayanan",
      foto: "/images/pemerintahan/kasi-pelayanan.jpg",
      nip: "",
    },
  ],

  // ============================================
  // BPD (BADAN PERMUSYAWARATAN DESA)
  // ============================================
  // [GANTI: Sesuaikan dengan anggota BPD desa Anda]
  bpd: [
    {
      nama: "[GANTI: Nama Ketua BPD]",
      jabatan: "Ketua BPD",
      foto: "/images/pemerintahan/ketua-bpd.jpg",
    },
    {
      nama: "[GANTI: Nama Wakil Ketua BPD]",
      jabatan: "Wakil Ketua BPD",
      foto: "/images/pemerintahan/wakil-bpd.jpg",
    },
    {
      nama: "[GANTI: Nama Sekretaris BPD]",
      jabatan: "Sekretaris BPD",
      foto: "/images/pemerintahan/sekretaris-bpd.jpg",
    },
  ],
};

// ============================================
// DATA UMKM DESA
// ============================================
// [GANTI: Sesuaikan dengan UMKM yang ada di desa Anda]
export const umkmData = [
  {
    id: 1,
    nama: "[GANTI: Nama UMKM 1]",
    kategori: "Kuliner",
    deskripsi: "[GANTI: Deskripsi singkat UMKM]",
    produk: ["Produk 1", "Produk 2", "Produk 3"],
    pemilik: "[GANTI: Nama Pemilik]",
    alamat: "[GANTI: Alamat UMKM]",
    telepon: "[GANTI: Nomor Telepon]",
    foto: "/images/umkm/umkm-1.jpg",
    featured: true,
  },
  {
    id: 2,
    nama: "[GANTI: Nama UMKM 2]",
    kategori: "Kerajinan",
    deskripsi: "[GANTI: Deskripsi singkat UMKM]",
    produk: ["Produk 1", "Produk 2"],
    pemilik: "[GANTI: Nama Pemilik]",
    alamat: "[GANTI: Alamat UMKM]",
    telepon: "[GANTI: Nomor Telepon]",
    foto: "/images/umkm/umkm-2.jpg",
    featured: true,
  },
  {
    id: 3,
    nama: "[GANTI: Nama UMKM 3]",
    kategori: "Pertanian",
    deskripsi: "[GANTI: Deskripsi singkat UMKM]",
    produk: ["Produk 1", "Produk 2"],
    pemilik: "[GANTI: Nama Pemilik]",
    alamat: "[GANTI: Alamat UMKM]",
    telepon: "[GANTI: Nomor Telepon]",
    foto: "/images/umkm/umkm-3.jpg",
    featured: false,
  },
  {
    id: 4,
    nama: "[GANTI: Nama UMKM 4]",
    kategori: "Fashion",
    deskripsi: "[GANTI: Deskripsi singkat UMKM]",
    produk: ["Produk 1", "Produk 2"],
    pemilik: "[GANTI: Nama Pemilik]",
    alamat: "[GANTI: Alamat UMKM]",
    telepon: "[GANTI: Nomor Telepon]",
    foto: "/images/umkm/umkm-4.jpg",
    featured: false,
  },
];

// ============================================
// DATA WISATA RELIGI
// ============================================
// [GANTI: Sesuaikan dengan objek wisata religi di desa Anda]
export const wisataData = [
  {
    id: 1,
    nama: "[GANTI: Nama Wisata Religi 1]",
    kategori: "Makam",
    deskripsi: "[GANTI: Deskripsi lengkap wisata religi, sejarah, dan informasi penting lainnya]",
    lokasi: "[GANTI: Lokasi/Dusun]",
    // [GANTI: Path gambar - letakkan di /src/assets/images/wisata/]
    gambar: [
      "/images/wisata/wisata-1-1.jpg",
      "/images/wisata/wisata-1-2.jpg",
    ],
    fasilitas: ["Mushola", "Area Parkir", "Toilet", "Gazebo"],
    jamBuka: "24 Jam",
    tiketMasuk: "Gratis (Infaq Sukarela)",
    featured: true,
  },
  {
    id: 2,
    nama: "[GANTI: Nama Wisata Religi 2]",
    kategori: "Masjid Bersejarah",
    deskripsi: "[GANTI: Deskripsi lengkap wisata religi]",
    lokasi: "[GANTI: Lokasi/Dusun]",
    gambar: [
      "/images/wisata/wisata-2-1.jpg",
    ],
    fasilitas: ["Tempat Wudhu", "Area Parkir", "Toilet"],
    jamBuka: "05:00 - 21:00",
    tiketMasuk: "Gratis",
    featured: true,
  },
  {
    id: 3,
    nama: "[GANTI: Nama Wisata Alam/Religi 3]",
    kategori: "Wisata Alam",
    deskripsi: "[GANTI: Deskripsi lengkap wisata]",
    lokasi: "[GANTI: Lokasi/Dusun]",
    gambar: [
      "/images/wisata/wisata-3-1.jpg",
    ],
    fasilitas: ["Gazebo", "Area Parkir", "Warung Makan"],
    jamBuka: "06:00 - 18:00",
    tiketMasuk: "Rp 5.000",
    featured: false,
  },
];

// ============================================
// DATA GALERI
// ============================================
// [GANTI: Tambahkan foto-foto kegiatan desa]
export const galeriData = [
  {
    id: 1,
    judul: "[GANTI: Judul Kegiatan 1]",
    kategori: "Kegiatan Desa",
    tanggal: "2024-12-15",
    gambar: "/images/galeri/galeri-1.jpg",
    deskripsi: "[GANTI: Deskripsi kegiatan]",
  },
  {
    id: 2,
    judul: "[GANTI: Judul Kegiatan 2]",
    kategori: "Pembangunan",
    tanggal: "2024-11-20",
    gambar: "/images/galeri/galeri-2.jpg",
    deskripsi: "[GANTI: Deskripsi kegiatan]",
  },
  {
    id: 3,
    judul: "[GANTI: Judul Kegiatan 3]",
    kategori: "Keagamaan",
    tanggal: "2024-10-10",
    gambar: "/images/galeri/galeri-3.jpg",
    deskripsi: "[GANTI: Deskripsi kegiatan]",
  },
  {
    id: 4,
    judul: "[GANTI: Judul Kegiatan 4]",
    kategori: "Sosial",
    tanggal: "2024-09-17",
    gambar: "/images/galeri/galeri-4.jpg",
    deskripsi: "[GANTI: Deskripsi kegiatan]",
  },
  {
    id: 5,
    judul: "[GANTI: Judul Kegiatan 5]",
    kategori: "Kegiatan Desa",
    tanggal: "2024-08-17",
    gambar: "/images/galeri/galeri-5.jpg",
    deskripsi: "[GANTI: Deskripsi kegiatan]",
  },
  {
    id: 6,
    judul: "[GANTI: Judul Kegiatan 6]",
    kategori: "Pembangunan",
    tanggal: "2024-07-15",
    gambar: "/images/galeri/galeri-6.jpg",
    deskripsi: "[GANTI: Deskripsi kegiatan]",
  },
];

// ============================================
// DATA BERITA / PENGUMUMAN
// ============================================
// [GANTI: Tambahkan berita dan pengumuman desa]
export const beritaData = [
  {
    id: 1,
    judul: "[GANTI: Judul Berita 1]",
    kategori: "Pengumuman",
    tanggal: "2024-12-20",
    ringkasan: "[GANTI: Ringkasan berita dalam 1-2 kalimat]",
    konten: "[GANTI: Konten lengkap berita]",
    gambar: "/images/berita/berita-1.jpg",
    penulis: "Admin Desa",
  },
  {
    id: 2,
    judul: "[GANTI: Judul Berita 2]",
    kategori: "Kegiatan",
    tanggal: "2024-12-15",
    ringkasan: "[GANTI: Ringkasan berita]",
    konten: "[GANTI: Konten lengkap berita]",
    gambar: "/images/berita/berita-2.jpg",
    penulis: "Admin Desa",
  },
  {
    id: 3,
    judul: "[GANTI: Judul Berita 3]",
    kategori: "Info",
    tanggal: "2024-12-10",
    ringkasan: "[GANTI: Ringkasan berita]",
    konten: "[GANTI: Konten lengkap berita]",
    gambar: "/images/berita/berita-3.jpg",
    penulis: "Admin Desa",
  },
];

// ============================================
// DATA LAYANAN DESA
// ============================================
export const layananData = [
  {
    id: 1,
    nama: "Surat Keterangan Domisili",
    deskripsi: "Pembuatan surat keterangan domisili untuk berbagai keperluan",
    persyaratan: [
      "Fotokopi KTP",
      "Fotokopi KK",
      "Surat Pengantar RT/RW",
    ],
    waktuProses: "1-2 Hari Kerja",
    biaya: "Gratis",
    icon: "document",
  },
  {
    id: 2,
    nama: "Surat Keterangan Usaha",
    deskripsi: "Pembuatan surat keterangan usaha untuk pelaku UMKM",
    persyaratan: [
      "Fotokopi KTP",
      "Fotokopi KK",
      "Surat Pengantar RT/RW",
      "Foto Lokasi Usaha",
    ],
    waktuProses: "2-3 Hari Kerja",
    biaya: "Gratis",
    icon: "briefcase",
  },
  {
    id: 3,
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi: "Pembuatan SKTM untuk keperluan pendidikan dan kesehatan",
    persyaratan: [
      "Fotokopi KTP",
      "Fotokopi KK",
      "Surat Pengantar RT/RW",
    ],
    waktuProses: "1-2 Hari Kerja",
    biaya: "Gratis",
    icon: "heart",
  },
  {
    id: 4,
    nama: "Pengantar Pembuatan KTP",
    deskripsi: "Surat pengantar untuk pembuatan KTP di Disdukcapil",
    persyaratan: [
      "Fotokopi KK",
      "Surat Pengantar RT/RW",
      "Pas Foto 3x4 (2 lembar)",
    ],
    waktuProses: "1 Hari Kerja",
    biaya: "Gratis",
    icon: "id-card",
  },
];

// ============================================
// KATEGORI UMKM
// ============================================
export const kategoriUMKM = [
  "Semua",
  "Kuliner",
  "Kerajinan",
  "Pertanian",
  "Fashion",
  "Jasa",
];

// ============================================
// KATEGORI WISATA
// ============================================
export const kategoriWisata = [
  "Semua",
  "Makam",
  "Masjid Bersejarah",
  "Pesantren",
  "Wisata Alam",
];
