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
  kodePos: "46158",
  
  // [GANTI: Sesuaikan dengan slogan/tagline desa Anda]
  tagline: "Sentra Kerupuk Kulit Priangan Timur",
  
  // [GANTI: Deskripsi singkat desa untuk hero section]
  deskripsiSingkat: "Desa Sukadana terletak di wilayah utara Kabupaten Tasikmalaya, dikenal sebagai sentra produksi Kerupuk Kulit (Dorokdok) terbesar di Priangan Timur dengan industri yang telah berkembang lebih dari 30 tahun.",
  
  // [GANTI: Deskripsi lengkap profil desa]
  deskripsiLengkap: `Desa Sukadana adalah sebuah desa yang terletak di Kecamatan Pagerageung, Kabupaten Tasikmalaya, Provinsi Jawa Barat. Desa ini terletak di wilayah utara Kabupaten Tasikmalaya dan berbatasan langsung dengan Kabupaten Ciamis di beberapa bagian wilayah kecamatan.

Dengan kontur wilayah yang berbukit dan didominasi oleh lahan pertanian serta perkebunan, Desa Sukadana menawarkan pemandangan alam yang asri dan udara yang sejuk. Mayoritas penduduknya adalah masyarakat suku Sunda yang memegang teguh nilai-nilai keagamaan dan gotong royong.

Desa Sukadana memiliki keunggulan ekonomi yang luar biasa dengan menjadi sentra produksi Kerupuk Kulit Sapi (Dorokdok) terbesar di wilayah Tasikmalaya Utara. Industri rumahan yang telah berkembang lebih dari 30 tahun ini, khususnya di Kampung Ambarayah, telah menjadi tulang punggung perekonomian desa dengan produk yang menembus pasar nasional hingga ekspor ke Malaysia dan Brunei Darussalam. Sektor pertanian tetap menjadi basis mata pencaharian sebagian besar penduduk, melengkapi dinamika ekonomi desa yang mandiri dan sejahtera.`,

  // ============================================
  // STATISTIK DESA
  // ============================================
  statistik: {
    // Data Desember 2025 (Terbaru)
    jumlahPenduduk: "4.116",
    pendudukLakiLaki: "2.058",
    pendudukPerempuan: "2.058",
    jumlahKK: "1.342",
    keluargaMiskin: "302",
    luasWilayah: "319.529", // dalam hektar
    jumlahDusun: "3",
    periodeData: "Desember 2025",
    penanggungJawab: "Kepala Desa (Aang Kusniadi) dan Kasi Pemerintahan (Gina Kamalia, S.Pd)",
  },

  // ============================================
  // MUTASI PENDUDUK (Desember 2025)
  // ============================================
  mutasiPenduduk: {
    periode: "Desember 2025",
    lahir: 0,
    meninggal: 2,
    pindah: 6,
    datang: 8,
    keterangan: "Pergerakan penduduk sangat minim pada bulan ini",
  },

  // ============================================
  // BATAS WILAYAH
  // ============================================
  batasWilayah: {
    utara: "Desa Guranteng",
    timur: "Desa Puteran",
    selatan: "Desa Sukamaju",
    barat: "Desa Pagerageung",
  },

  // ============================================
  // PENGGUNAAN LAHAN (Total: 319.529 Ha)
  // ============================================
  penggunaanLahan: {
    perumahan: "213.106", // Ha
    sawah: "94.55", // Ha
    perkebunan: "37.650", // Ha
    tanahPemerintahan: "4.838", // Ha
  },

  // ============================================
  // DATA KEPENDUDUKAN
  // ============================================
  kependudukan: {
    // Berdasarkan Tingkat Pendidikan (Desember 2025)
    pendidikan: {
      tidakSekolah: 136, // Tidak/Belum Sekolah/TK
      tamatSD: 1828,
      tamatSMP: 666,
      tamatSMA: 481,
      diplomaI: 0,
      diplomaII: 2,
      diplomaIII: 26,
      sarjanaS1: 53,
      magisterS2: 3,
      doktorS3: 0,
    },

    // Berdasarkan Kelompok Umur (Desember 2025)
    kelompokUmur: [
      { kelompok: "0-5 tahun", lakiLaki: 170, perempuan: 151, total: 321 },
      { kelompok: "6-12 tahun", lakiLaki: 248, perempuan: 238, total: 486 },
      { kelompok: "13-19 tahun", lakiLaki: 252, perempuan: 246, total: 498 },
      { kelompok: "20-29 tahun", lakiLaki: 342, perempuan: 344, total: 686 },
      { kelompok: "30-39 tahun", lakiLaki: 270, perempuan: 255, total: 525 },
      { kelompok: "40-49 tahun", lakiLaki: 263, perempuan: 262, total: 525 },
      { kelompok: "50-59 tahun", lakiLaki: 240, perempuan: 285, total: 525 },
      { kelompok: "60-64 tahun", lakiLaki: 115, perempuan: 121, total: 236 },
      { kelompok: ">65 tahun", lakiLaki: 158, perempuan: 156, total: 314 },
    ],

    // Berdasarkan Mata Pencaharian (Desember 2025)
    mataPencaharian: {
      buruhTani: 300,
      pedagang: 299,
      karyawanSwasta: 77,
      petani: 65,
      wiraswasta: 55,
      pnsGuru: 13,
      pensiunan: 7,
      tniPolri: 2,
      ustadz: 6,
      bidan: 1,
      pengrajin: 8,
      mahasiswa: 30,
      tki: 4,
      lainnya: 1710, // Ibu rumah tangga, anak, lansia
    },
  },

  // ============================================
  // SARANA PRASARANA
  // ============================================
  saranaPrasarana: {
    // Pemerintahan
    pemerintahan: {
      kondisiGedung: "Cukup Baik",
      ruangKepala: 1,
      ruangSekretaris: 2,
      ruangRapat: 1,
      ruangBPDLPM: 2,
      ruangPKK: 1,
    },

    // Kelembagaan & Personil
    kelembagaan: {
      bpd: 5, // Badan Permusyawaratan Desa
      lpm: 7, // Lembaga Pemberdayaan Masyarakat
      tpPKK: 26, // TP PKK Desa
      karangTaruna: 10,
      mui: 3, // MUI Desa
      bkmm: 3,
    },

    // Pendidikan
    pendidikan: {
      sdMI: 3,
      // TK, SLTP, SMA, Perguruan Tinggi: tidak ada data
    },

    // Kesehatan
    kesehatan: {
      polindes: 1,
      posyandu: 4,
      bidan: 1,
      dukunBayi: 1,
      kaderKesehatan: 20,
    },

    // Peribadahan
    peribadahan: {
      pondokPesantren: 4,
      masjidJami: 3,
      mushola: 15,
    },
  },

  // ============================================
  // KONDISI EKONOMI
  // ============================================
  ekonomi: {
    // Infrastruktur Jalan
    infrastrukturJalan: {
      jalanProvinsi: 1.5, // KM
      jalanDesa: 3, // KM
    },

    // Ekonomi Rakyat
    usaha: {
      jasaBengkel: 4,
      hullerGabah: 5, // Penggilingan Padi
      pengolahanKayu: 6,
      toko: 1,
      warung: 76,
    },

    // Perumahan
    perumahan: {
      permanen: 809,
      semiPermanen: 157,
      lainnya: 96,
    },

    // ============================================
    // INDUSTRI KERUPUK KULIT - PRIMADONA EKONOMI DESA
    // ============================================
    industriKerupukKulit: {
      // Sejarah dan Sentra Produksi
      sejarah: {
        tahunMulai: "1975",
        lamaBeroperasi: "Lebih dari 30 tahun",
        sentraProduksi: "Kampung Ambarayah",
        status: "Sentra produksi kerupuk kulit terbesar di Tasikmalaya Utara",
      },

      // Skala Usaha
      skalaUsaha: {
        pabrikBesar: 4,
        industriRumahTangga: "Puluhan unit",
        jenisUsaha: "Home industry berkembang menjadi industri skala menengah",
      },

      // Kapasitas Produksi
      produksi: {
        kapasitasHarian: "500 kg kulit sapi mentah (5 kuintal)",
        teknologi: "Oven pengering modern untuk produksi sepanjang tahun",
        keuntunganTeknologi: "Produksi tidak bergantung cuaca, maksimal di musim hujan",
        prosesProduksi: [
          "Pembersihan kulit sapi dari bulu",
          "Perebusan (pematangan)",
          "Pemotongan",
          "Penjemuran/Pengovenan",
          "Penggorengan menjadi kerupuk siap santap"
        ],
      },

      // Jangkauan Pemasaran
      pemasaran: {
        lokal: ["Tasikmalaya", "Ciamis", "Priangan Timur"],
        nasional: ["Jakarta", "Bandung", "Semarang", "Tegal", "Kebumen", "Surabaya"],
        internasional: ["Malaysia", "Brunei Darussalam"],
        deskripsi: "Produk telah menembus pasar lokal, nasional, hingga ekspor internasional",
      },

      // Dampak Sosial-Ekonomi
      dampakEkonomi: {
        penyerapanTenagaKerja: "Ratusan tenaga kerja lokal",
        pemberdayaanPerempuan: "Ibu-ibu rumah tangga dapat penghasilan ratusan ribu rupiah per minggu",
        perputaranUang: "Ratusan juta rupiah per bulan",
        kemandirian: "Pembangunan fasilitas umum secara swadaya tanpa sepenuhnya bergantung pada pemerintah",
        multiflierEffect: "Efek berganda signifikan bagi kesejahteraan warga",
      },

      // Deskripsi Lengkap
      deskripsi: `Industri Kerupuk Kulit Sapi (Dorokdok) merupakan komoditas unggulan utama Desa Sukadana yang telah menjadi warisan turun-temurun selama lebih dari 30 tahun sejak tahun 1975. Konsentrasi produksi terbesar berada di Kampung Ambarayah, di mana aroma khas pengolahan kulit sapi menjadi pemandangan sehari-hari yang menandakan denyut nadi ekonomi warga.
      
Dengan kapasitas produksi mencapai 5 kuintal (500 kg) kulit sapi mentah per hari dan didukung teknologi oven pengering modern, industri ini mampu beroperasi maksimal sepanjang tahun tanpa terpengaruh musim. Produk kerupuk kulit dari Desa Sukadana telah menembus pasar nasional hingga ekspor ke Malaysia dan Brunei Darussalam, membuktikan kualitas rasa yang kompetitif.
      
Keberadaan industri ini memberikan multiplier effect yang signifikan dengan menyerap ratusan tenaga kerja lokal, memberdayakan ibu-ibu rumah tangga yang mampu menghasilkan ratusan ribu rupiah per minggu, dan menggerakkan perputaran uang mencapai ratusan juta rupiah per bulan. Tingginya aktivitas ekonomi ini mendorong kemandirian desa dalam pembangunan infrastruktur dan fasilitas umum secara swadaya.`,
    },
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
  // WILAYAH ADMINISTRASI (Desember 2025)
  // ============================================
  // Desa Sukadana memiliki 3 dusun
  dusun: [
    {
      nama: "Dusun Ambarayah",
      ketua: "Imin",
      jumlahRT: 7,
      jumlahRW: 3,
      jumlahPenduduk: 1607,
      lakiLaki: 796,
      perempuan: 811,
      jumlahKK: 524,
      keterangan: "Dusun Terpadat - Sentra Kerupuk Kulit",
    },
    {
      nama: "Dusun Cimanglid",
      ketua: "Dea Asgara",
      jumlahRT: 7,
      jumlahRW: 4,
      jumlahPenduduk: 1551,
      lakiLaki: 792,
      perempuan: 759,
      jumlahKK: 514,
      keterangan: "Dusun Terbesar Kedua",
    },
    {
      nama: "Dusun Cikijing",
      ketua: "Dani Asyauri",
      jumlahRT: 4,
      jumlahRW: 1,
      jumlahPenduduk: 958,
      lakiLaki: 470,
      perempuan: 488,
      jumlahKK: 304,
      keterangan: "Dusun dengan wilayah terkecil",
    },
  ],

  // ============================================
  // KONTAK & LOKASI
  // ============================================
  kontak: {
    // Alamat lengkap kantor desa
    alamat: "Jln. Suryalaya No 72 Ds. Sukadana Kec. Pagerageung Kab. Tasikmalaya Kode Pos 46158",
    
    // Nomor telepon kantor desa
    telepon: "(0265)754063",
    
    // Nomor WhatsApp untuk kontak
    whatsapp: "6282395378578",
    
    // Email resmi desa
    email: "desasukadana72@gmail.com",
    
    // Koordinat lokasi untuk Google Maps
    koordinat: {
      lat: -7.1180272,
      lng: 108.1832739,
    },
    
    // Link Google Maps
    googleMapsLink: "https://www.google.com/maps/place/Kantor+Desa+Sukadana/@-7.0674117,108.1225396,12z/data=!4m6!3m5!1s0x2e6f49041482955d:0xeaba43533170b2e!8m2!3d-7.1180272!4d108.1832739!16s%2Fg%2F11c2jtf7qs?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoASAFQAw%3D%3D",
    googleMapsEmbed: "https://maps.google.com/maps?q=-7.1180272,108.1832739&hl=id&z=16&output=embed",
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
  perangkatDesa: [
    {
      nama: "Yanti Nuryanti, S.Pd.I",
      jabatan: "Sekretaris Desa",
      foto: "/images/pemerintahan/sekdes.jpg",
      nip: "",
    },
    {
      nama: "Ninafribuana",
      jabatan: "Kaur Tata Usaha dan Umum",
      foto: "/images/pemerintahan/kaur-umum.jpg",
      nip: "",
    },
    {
      nama: "Cucu Kusnandar, ST",
      jabatan: "Kaur Perencanaan",
      foto: "/images/pemerintahan/kaur-perencanaan.jpg",
      nip: "",
    },
    {
      nama: "Tedi Trisna",
      jabatan: "Kaur Keuangan",
      foto: "/images/pemerintahan/kaur-keuangan.jpg",
      nip: "",
    },
    {
      nama: "Bambang Yoga Aditya, S.Pd",
      jabatan: "Kasi Pelayanan",
      foto: "/images/pemerintahan/kasi-pelayanan.jpg",
      nip: "",
    },
    {
      nama: "Gina Kamalia, S.Pd",
      jabatan: "Kasi Pemerintahan",
      foto: "/images/pemerintahan/kasi-pemerintahan.jpg",
      nip: "",
    },
    {
      nama: "Eson, S.Pd",
      jabatan: "Kasi Kesejahteraan",
      foto: "/images/pemerintahan/kasi-kesejahteraan.jpg",
      nip: "",
    },
    {
      nama: "Inal Rahmat, A.md",
      jabatan: "Staf Pelaksana",
      foto: "/images/pemerintahan/staf-pelaksana.jpg",
      nip: "",
    },
  ],

  // ============================================
  // BPD (BADAN PERMUSYAWARATAN DESA)
  // ============================================
  bpd: [
    {
      nama: "Dadang Heryana",
      jabatan: "Ketua BPD",
      foto: "/images/pemerintahan/ketua-bpd.jpg",
    },
    {
      nama: "Ahmad Fauzi",
      jabatan: "Sekretaris BPD",
      foto: "/images/pemerintahan/sekretaris-bpd.jpg",
    },
    {
      nama: "Parhan",
      jabatan: "Anggota BPD",
      foto: "/images/pemerintahan/anggota-bpd-1.jpg",
    },
    {
      nama: "Dede Hermansyah",
      jabatan: "Bendahara BPD",
      foto: "/images/pemerintahan/bendahara-bpd.jpg",
    },
    {
      nama: "Lili",
      jabatan: "Anggota BPD",
      foto: "/images/pemerintahan/anggota-bpd-2.jpg",
    },
  ],
};

// ============================================
// DATA UMKM DESA
// ============================================
// Data UMKM Kerupuk Kulit - Komoditas Unggulan Desa Sukadana
export const umkmData = [
  {
    id: 1,
    nama: "Kerupuk Kulit MJ dan Aneka Makanan Ringan Mustika Jaya",
    tahunBerdiri: "2019",
    deskripsi: "UMKM yang bergerak di bidang produksi kerupuk kulit dan keripik singkong yang berada di Kampung Ambarayah. Mempekerjakan 8 orang pekerja dengan sistem borongan, menggunakan bahan baku kerupuk kulit setengah jadi sehingga proses produksi difokuskan pada penggorengan dan packing. Produk telah didistribusikan hingga ke toko-toko di Bandung.",
    produk: ["Kerupuk Kulit", "Keripik Singkong"],
    pemilik: "Bapak Taufik",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    foto: "/images/umkm/KERUPUK KULIT MJ/kerupukkulitmj1.jpg",
    galeri: [
      "/images/umkm/KERUPUK KULIT MJ/kerupukkulitmj1.jpg",
      "/images/umkm/KERUPUK KULIT MJ/kerupukkulitmj2.jpg",
      "/images/umkm/KERUPUK KULIT MJ/kerupukkulitmj3.jpg",
      "/images/umkm/KERUPUK KULIT MJ/kerupukkulitmj4.jpg",
    ],
    featured: true,
    detail: "Tantangan utama berkaitan dengan faktor cuaca pada musim hujan dimana mentahan kerupuk kulit menjadi lebih sulit untuk kering karena harus dijemur dibawah matahari langsung. Produk keripik singkong telah memiliki sertifikat halal, sedangkan kerupuk kulit belum bersertifikat halal namun mengikuti standar dari pabrik besar.",
    sertifikasi: ["Halal (Keripik Singkong)"],
  },
  {
    id: 2,
    nama: "Kerupuk Kulit HM",
    tahunBerdiri: "2016",
    deskripsi: "Usaha kerupuk kulit yang melakukan proses produksi secara mandiri mulai dari bahan mentah hingga menjadi produk siap jual dalam satu lokasi yang sama. Tahapan pengolahan kulit dilakukan di area belakang rumah produksi dengan jangkauan pasar hingga luar kota seperti Semarang, Magelang, dan Purbalingga.",
    produk: ["Kerupuk Kulit Premium"],
    pemilik: "Bapak Haji Oyo",
    alamat: "Desa Sukadana",
    foto: "/images/umkm/KERUPUK KULIT HM/kerupukkulithm1.jpg",
    galeri: [
      "/images/umkm/KERUPUK KULIT HM/kerupukkulithm1.jpg",
      "/images/umkm/KERUPUK KULIT HM/kerupukkulithm2.jpg",
      "/images/umkm/KERUPUK KULIT HM/kerupukkulithm3.jpg",
      "/images/umkm/KERUPUK KULIT HM/kerupukkulithm4.jpg",
    ],
    featured: true,
    detail: "Proses penggorengan tidak dilakukan setiap hari melainkan disesuaikan dengan jumlah pesanan yang masuk guna menjaga kualitas dan kesegaran produk.",
    sertifikasi: [],
  },
  {
    id: 3,
    nama: "Tahu Randu",
    tahunBerdiri: "2009",
    deskripsi: "Usaha pengolahan kacang kedelai menjadi produk tahu dengan kapasitas produksi sekitar 40 kg kacang kedelai dalam sekali produksi. Produk utama adalah tahu apung atau tahu isi yang sudah digoreng siap konsumsi. Harga jual berkisar antara Rp300-Rp400 per biji.",
    produk: ["Tahu Apung", "Tahu Isi Goreng"],
    pemilik: "Bapak Jajang Jaelani",
    alamat: "Jl. Raya Pagerageung No.16, Desa Sukadana",
    foto: "/images/umkm/TAHU RANDU/tahurandu1.jpg",
    galeri: [
      "/images/umkm/TAHU RANDU/tahurandu1.jpg",
      "/images/umkm/TAHU RANDU/tahurandu2.jpg",
      "/images/umkm/TAHU RANDU/tahurandu3.jpg",
    ],
    featured: false,
    detail: "Dijalankan oleh dua orang pekerja, tergolong usaha skala kecil hingga menengah. Saat ini hanya mendistribusikan produk di wilayah Pagerageung.",
    sertifikasi: ["Halal", "NIB"],
  },
  {
    id: 4,
    nama: "Pabrik Tahu THC (Tahu Haji Cipicung)",
    tahunBerdiri: "1990-an",
    deskripsi: "Usaha pangan lokal yang dirintis sejak tahun 1970-an dan resmi berdiri pada 1990-an. Produksi dilakukan setiap hari dari setelah subuh hingga menjelang ashar dengan distribusi ke berbagai wilayah termasuk Pagerageung, Ciawi, Rajapolah, Panjalu, dan Panumbangan. Produk utama adalah tahu goreng berwarna putih yang dipasarkan ke pasar tradisional.",
    produk: ["Tahu Goreng Putih"],
    pemilik: "Haji Cipicung",
    alamat: "Pagerageung, Desa Sukadana",
    foto: "/images/umkm/Pabrik Tahu THC (Tahu Haji Cipicung)/Pabrik Tahu THC (Tahu Haji Cipicung).png",
    galeri: [
      "/images/umkm/Pabrik Tahu THC (Tahu Haji Cipicung)/Pabrik Tahu THC (Tahu Haji Cipicung).png"
    ],
    featured: true,
    detail: "Harga tahu dijual Rp250-Rp400 per potong. Limbah hasil produksi dimanfaatkan sebagai pakan ikan di kolam, mendukung konsep usaha ramah lingkungan. Proses produksi telah menggunakan mesin untuk meningkatkan efisiensi dan kapasitas.",
    sertifikasi: [],
  },
  {
    id: 5,
    nama: "Kerupuk Kulit Cap Wayang",
    tahunBerdiri: "2018",
    deskripsi: "Usaha kerupuk kulit dengan merek Cap Wayang yang berasal dari wilayah Jawa. Kapasitas produksi mencapai 175 iket dengan ketentuan 1 iket terdiri dari 10 pack kerupuk. Melibatkan 24 orang pekerja dalam proses produksi hingga pengemasan.",
    produk: ["Kerupuk Kulit Cap Wayang"],
    pemilik: "Bapak Entang",
    alamat: "Desa Sukadana",
    foto: "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang1.jpg",
    galeri: [
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang1.jpg",
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang2.jpg",
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang3.jpg",
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang4.jpg",
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang5.jpg",
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang6.jpg",
      "/images/umkm/KERUPUK KULIT CAP WAYANG/kerupukkulitcapwayang7.jpg",
    ],
    featured: true,
    detail: "Usaha ini telah memiliki legalitas lengkap untuk mendukung keberlanjutan usaha termasuk standar kelayakan pangan dan perlindungan hak kekayaan intelektual.",
    sertifikasi: ["Halal", "PIRT", "HKI"],
  },
  {
    id: 6,
    nama: "Pabrik Bata UND Ambarayah",
    tahunBerdiri: "~25 Tahun",
    deskripsi: "Pabrik bata yang bergerak di bidang produksi bahan bangunan yang telah dirintis selama kurang lebih 25 tahun, berawal dari wilayah Paseh/Puteran. Kini memiliki dua lokasi produksi di Desa Ambarayah yang berdiri sejak tahun 2020 dan 2021. Menghasilkan bata polosan dengan merek tulisan UND dengan harga jual Rp510-Rp520 per buah.",
    produk: ["Bata Merah UND"],
    pemilik: "Bapak Ucu Tolib",
    alamat: "Desa Ambarayah",
    foto: "/images/umkm/BATA UND/bata1.jpg",
    galeri: [
      "/images/umkm/BATA UND/bata1.jpg",
      "/images/umkm/BATA UND/bata2.jpg",
      "/images/umkm/BATA UND/bata3.jpg",
    ],
    featured: false,
    detail: "Pada awal perintisan, produksi dilakukan secara otodidak dan manual tanpa menggunakan mesin giling karena keterbatasan modal. Produksi tetap berjalan rutin karena bata merupakan kebutuhan bangunan yang selalu digunakan masyarakat.",
    sertifikasi: [],
  },
  {
    id: 7,
    nama: "Tempe Randu",
    tahunBerdiri: "2010",
    deskripsi: "Usaha produksi tempe tradisional yang mengolah kacang kedelai berkualitas menjadi tempe segar dengan cita rasa khas. Diproduksi dengan proses fermentasi alami menggunakan ragi pilihan untuk menghasilkan tempe dengan tekstur dan rasa yang optimal. Melayani kebutuhan pasar lokal dengan produksi rutin setiap hari.",
    produk: ["Tempe Segar", "Tempe Goreng"],
    pemilik: "Bapak Jajang",
    alamat: "Jl. Raya Pagerageung, Desa Sukadana",
    foto: "/images/umkm/TEMPE RANDU/temperandu1.jpg",
    galeri: [
      "/images/umkm/TEMPE RANDU/temperandu1.jpg",
      "/images/umkm/TEMPE RANDU/temperandu2.jpg",
    ],
    featured: false,
    detail: "Proses produksi dimulai dari pemilihan kedelai berkualitas, pencucian, perebusan, peragian, hingga pembungkusan dengan daun pisang. Tempe diproduksi fresh setiap hari untuk menjaga kesegaran dan kualitas produk.",
    sertifikasi: ["Halal"],
  },
  {
    id: 8,
    nama: "Pabrik Kerupuk Kulit H. Momo - Merek Mandiri",
    tahunBerdiri: "1995",
    deskripsi: "UMKM unggulan yang telah berdiri sejak 1995 dan dikelola secara turun-temurun. Berfokus pada produksi kerupuk kulit setengah jadi yang dikirim ke pabrik lanjutan di Jakarta untuk pengolahan akhir dan distribusi. Bahan baku kulit sapi didatangkan langsung dari Bandung. Produk telah dipasarkan ke berbagai daerah di Pulau Jawa dan Kalimantan dengan kapasitas produksi mencapai 250 kg per hari.",
    produk: ["Kerupuk Kulit Merek Mandiri"],
    pemilik: "Bapak H. Momo",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    foto: "/images/umkm/Pabrik Kerupuk Kulit H. Momo - Merek Mandiri/Pabrik Kerupuk Kulit H. Momo - Merek Mandiri.jpeg",
    galeri: [
      "/images/umkm/Pabrik Kerupuk Kulit H. Momo - Merek Mandiri/Pabrik Kerupuk Kulit H. Momo - Merek Mandiri.jpeg"
    ],
    featured: true,
    detail: "Menerapkan standar kualitas ketat dimana pembuatan kerupuk harus menggunakan kulit yang masih baru dan segar, tidak diperbolehkan menggunakan kulit sisa dari hari sebelumnya. Kendala utama adalah menurunnya ketersediaan bahan baku kulit terutama setelah bulan Syawal.",
    sertifikasi: [],
  },
];

// ============================================
// DATA WISATA RELIGI
// ============================================
// [GANTI: Sesuaikan dengan objek wisata religi di desa Anda]
export const wisataData = [
  {
    id: 1,
    nama: "Geger Beas",
    kategori: "Wisata Religi",
    deskripsi: "Kampung Ambarayah merupakan salah satu kampung yang berada di Desa Sukadana, Kecamatan Pagerageung, Kabupaten Tasikmalaya. Di kampung inilah terdapat sebuah situs religi bersejarah yang dikenal dengan nama Geger Beas, sebuah peninggalan masa lampau yang hingga kini masih dijaga dan dihormati oleh masyarakat setempat.",
    lokasi: "Kampung Ambarayah, Desa Sukadana",
    gambar: [
      "/images/wisata/gegerbeas1.jpeg",
      "/images/wisata/gegerbeas2.jpeg",
      "/images/wisata/gegerbeas3.jpeg",
      "/images/wisata/gegerbeas4.jpeg",
    ],
    fasilitas: ["Area Parkir", "Tempat Ibadah", "Gazebo", "Area Ziarah"],
    jamBuka: "24 Jam",
    tiketMasuk: "Gratis (Infaq Sukarela)",
    featured: true,
    // Detail sejarah
    sejarah: {
      tokoh: "Eyang Sumpena (Eyang Sukma)",
      asal: "Demak",
      pangkat: "Senopati",
      peran: "Penyebar ajaran Islam di wilayah Pagerageung dan sekitarnya"
    },
    // Informasi geografis
    geografis: {
      nama: "Bukit Kembar Geger Beas",
      bukitSelatan: "Geger Beas Kidul (Kebuyutan Eyang Sumpena)",
      bukitUtara: "Geger Beas Kaler"
    },
    // Artikel lengkap untuk ditampilkan
    artikelLengkap: [
      {
        judul: "Asal Usul Nama Geger Beas",
        konten: "Geger Beas dipercaya sebagai lokasi maqom seorang tokoh Islam bernama Eyang Sumpena atau Eyang Sukma, yang berperan dalam penyebaran ajaran Islam di wilayah Pagerageung dan sekitarnya. Menurut penuturan juru kunci serta cerita yang diwariskan secara turun-temurun, nama 'Geger Beas' berasal dari kata beas yang berarti beras. Dahulu, kawasan ini diyakini sebagai tempat berkumpulnya hasil panen beras masyarakat, yang kemudian menjadi bagian dari sejarah dan penamaan situs tersebut."
      },
      {
        judul: "Petilasan Bersejarah",
        konten: "Petilasan Geger Beas dikenal sebagai tempat singgah para tokoh pendiri dan penyebar agama di wilayah Sukadana. Nama Geger Beas juga merujuk pada sebuah peristiwa penting di masa lalu yang berkaitan dengan keberadaan beras sebagai sumber kehidupan masyarakat. Nilai sejarah inilah yang menjadikan Geger Beas tidak hanya sebagai tempat ziarah, tetapi juga sebagai simbol kearifan lokal dan perjuangan para leluhur."
      },
      {
        judul: "Bukit Kembar Geger Beas",
        konten: "Secara geografis, Situs Geger Beas berada di kawasan Bukit Kembar Geger Beas, yang terdiri dari dua bukit dengan kontur dan ketinggian yang hampir sama. Bukit di bagian selatan dikenal sebagai Geger Beas Kidul, sementara bukit di sisi utara disebut Geger Beas Kaler. Bukit Geger Beas Kidul diyakini sebagai kebuyutan Eyang Sumpena. Berdasarkan cerita lisan masyarakat dan sumber tertulis dalam buku Pagerageung dari Masa ke Masa, Eyang Sukma dipercaya merupakan tokoh dari Demak berpangkat Senopati yang bergabung dengan pasukan Islam Cirebon."
      },
      {
        judul: "Destinasi Wisata Religi & Budaya",
        konten: "Hingga kini, Geger Beas ramai dikunjungi para peziarah, terutama pada waktu-waktu tertentu, untuk berdoa, berziarah, serta mengambil hikmah dari nilai spiritual dan sejarah yang ada. Pemerintah desa bersama masyarakat terus bergotong royong menjaga dan mengembangkan Situs Geger Beas sebagai destinasi wisata religi dan budaya, sekaligus upaya melestarikan warisan sejarah Desa Sukadana untuk generasi mendatang."
      }
    ]
  },
];

// ============================================
// DATA GALERI
// ============================================
export const galeriData = [
  // Perayaan 17 Agustus
  {
    id: 1,
    judul: "Upacara Peringatan HUT RI ke-79",
    kategori: "Kegiatan Desa",
    tanggal: "2024-08-17",
    gambar: "/images/galeri/17 Agustus/17agustus1.jpeg",
    deskripsi: "Upacara bendera dalam rangka memperingati Hari Kemerdekaan Republik Indonesia ke-79 yang dihadiri oleh seluruh perangkat desa dan masyarakat Desa Sukadana.",
  },
  {
    id: 2,
    judul: "Pengibaran Bendera Merah Putih",
    kategori: "Kegiatan Desa",
    tanggal: "2024-08-17",
    gambar: "/images/galeri/17 Agustus/17agustus2.jpeg",
    deskripsi: "Momen khidmat pengibaran bendera merah putih yang dilaksanakan di halaman kantor desa sebagai wujud rasa syukur dan mengenang jasa para pahlawan.",
  },
  {
    id: 3,
    judul: "Penyerahan Hadiah Lomba 17 Agustus",
    kategori: "Kegiatan Desa",
    tanggal: "2024-08-17",
    gambar: "/images/galeri/17 Agustus/17agustus3.jpeg",
    deskripsi: "Penyerahan hadiah kepada para pemenang lomba-lomba dalam rangka memeriahkan HUT RI yang diikuti oleh masyarakat dari berbagai kalangan usia.",
  },
  {
    id: 4,
    judul: "Lomba Kemerdekaan Masyarakat",
    kategori: "Kegiatan Desa",
    tanggal: "2024-08-17",
    gambar: "/images/galeri/17 Agustus/17agustus4.jpeg",
    deskripsi: "Berbagai lomba tradisional dan modern yang diselenggarakan untuk mempererat tali persaudaraan antar warga desa dalam suasana kemeriahan HUT RI.",
  },
  {
    id: 5,
    judul: "Penutupan Acara 17 Agustus",
    kategori: "Kegiatan Desa",
    tanggal: "2024-08-17",
    gambar: "/images/galeri/17 Agustus/17agustus5.jpeg",
    deskripsi: "Penutupan rangkaian acara peringatan kemerdekaan dengan penuh suka cita dan semangat kebersamaan seluruh warga Desa Sukadana.",
  },

  // Apel Pagi
  {
    id: 6,
    judul: "Apel Pagi Perangkat Desa",
    kategori: "Pemerintahan",
    tanggal: "2024-11-20",
    gambar: "/images/galeri/Apel Pagi/apel1.jpeg",
    deskripsi: "Apel pagi rutin yang dilaksanakan setiap hari kerja sebagai bentuk koordinasi dan evaluasi kinerja perangkat desa dalam melayani masyarakat.",
  },
  {
    id: 7,
    judul: "Briefing Pagi Perangkat Desa",
    kategori: "Pemerintahan",
    tanggal: "2024-11-21",
    gambar: "/images/galeri/Apel Pagi/apel2.jpeg",
    deskripsi: "Kegiatan briefing pagi untuk membahas program kerja dan koordinasi tugas-tugas pelayanan kepada masyarakat.",
  },

  // Keagamaan
  {
    id: 8,
    judul: "Peringatan Hari Besar Islam",
    kategori: "Keagamaan",
    tanggal: "2024-10-15",
    gambar: "/images/galeri/Keagamaan/keagamaan1.jpeg",
    deskripsi: "Peringatan hari besar Islam yang dihadiri oleh masyarakat Desa Sukadana dengan berbagai kegiatan keagamaan dan sosial.",
  },
  {
    id: 9,
    judul: "Pengajian Rutin Masyarakat",
    kategori: "Keagamaan",
    tanggal: "2024-10-20",
    gambar: "/images/galeri/Keagamaan/keagamaan2.jpeg",
    deskripsi: "Kegiatan pengajian rutin yang diselenggarakan untuk meningkatkan keimanan dan silaturahmi antar warga.",
  },
  {
    id: 10,
    judul: "Kegiatan Keagamaan Majelis Taklim",
    kategori: "Keagamaan",
    tanggal: "2024-10-25",
    gambar: "/images/galeri/Keagamaan/keagamaan3.jpeg",
    deskripsi: "Majelis taklim yang dihadiri oleh ibu-ibu dan remaja putri untuk memperdalam ilmu agama Islam.",
  },
  {
    id: 11,
    judul: "Dzikir Bersama Masyarakat",
    kategori: "Keagamaan",
    tanggal: "2024-10-30",
    gambar: "/images/galeri/Keagamaan/keagamaan4.jpeg",
    deskripsi: "Kegiatan dzikir bersama sebagai wujud syukur kepada Allah SWT dan mempererat ukhuwah Islamiyah.",
  },
  {
    id: 12,
    judul: "Perayaan Maulid Nabi Muhammad SAW",
    kategori: "Keagamaan",
    tanggal: "2024-09-27",
    gambar: "/images/galeri/Keagamaan/keagamaan5.jpeg",
    deskripsi: "Peringatan Maulid Nabi Muhammad SAW dengan pembacaan sholawat dan ceramah agama yang dihadiri seluruh lapisan masyarakat.",
  },

  // Pelantikan Punduh
  {
    id: 13,
    judul: "Pelantikan Punduh Desa Sukadana",
    kategori: "Pemerintahan",
    tanggal: "2024-09-10",
    gambar: "/images/galeri/Pelantikan Punduh/pelantikanpunduh1.jpeg",
    deskripsi: "Pelantikan punduh (kepala dusun) sebagai perpanjangan tangan pemerintah desa dalam melayani masyarakat di tingkat dusun.",
  },
  {
    id: 14,
    judul: "Sumpah Janji Punduh Terpilih",
    kategori: "Pemerintahan",
    tanggal: "2024-09-10",
    gambar: "/images/galeri/Pelantikan Punduh/pelantikanpunduh2.jpeg",
    deskripsi: "Pengucapan sumpah janji punduh terpilih untuk menjalankan tugas dan tanggung jawab dengan amanah dan penuh dedikasi.",
  },

  // Pembagian Bansos
  {
    id: 15,
    judul: "Pembagian Bantuan Sosial kepada Warga",
    kategori: "Sosial",
    tanggal: "2024-12-05",
    gambar: "/images/galeri/Pembagian Bansos/pembagianbansos1.jpeg",
    deskripsi: "Penyaluran bantuan sosial dari pemerintah kepada masyarakat kurang mampu sebagai bentuk kepedulian terhadap kesejahteraan warga.",
  },
  {
    id: 16,
    judul: "Distribusi Sembako untuk Masyarakat",
    kategori: "Sosial",
    tanggal: "2024-12-05",
    gambar: "/images/galeri/Pembagian Bansos/pembagianbansos2.jpeg",
    deskripsi: "Pembagian paket sembako kepada keluarga penerima manfaat yang dilaksanakan secara tertib dan transparan.",
  },
  {
    id: 17,
    judul: "Penyerahan Bansos kepada Lansia",
    kategori: "Sosial",
    tanggal: "2024-12-06",
    gambar: "/images/galeri/Pembagian Bansos/pembagianbansos3.jpeg",
    deskripsi: "Penyerahan bantuan sosial khusus kepada lansia sebagai bentuk penghormatan dan perhatian kepada generasi terdahulu.",
  },
  {
    id: 18,
    judul: "Pendataan Penerima Bantuan Sosial",
    kategori: "Sosial",
    tanggal: "2024-12-04",
    gambar: "/images/galeri/Pembagian Bansos/pembagianbansos4.jpeg",
    deskripsi: "Proses pendataan dan verifikasi penerima bantuan sosial untuk memastikan tepat sasaran dan sesuai kriteria.",
  },

  // Rapat
  {
    id: 19,
    judul: "Rapat Koordinasi Perangkat Desa",
    kategori: "Pemerintahan",
    tanggal: "2024-11-15",
    gambar: "/images/galeri/Rapat/rapat1.jpeg",
    deskripsi: "Rapat koordinasi rutin perangkat desa untuk membahas program kerja dan evaluasi pelaksanaan kegiatan desa.",
  },
  {
    id: 20,
    judul: "Musyawarah Pembangunan Desa",
    kategori: "Pemerintahan",
    tanggal: "2024-11-16",
    gambar: "/images/galeri/Rapat/rapat2.jpeg",
    deskripsi: "Musyawarah perencanaan pembangunan desa yang melibatkan seluruh stakeholder untuk merumuskan prioritas pembangunan.",
  },
  {
    id: 21,
    judul: "Rapat Evaluasi Kinerja Desa",
    kategori: "Pemerintahan",
    tanggal: "2024-11-17",
    gambar: "/images/galeri/Rapat/rapat3.jpeg",
    deskripsi: "Rapat evaluasi kinerja untuk menilai capaian program kerja dan merencanakan perbaikan di masa mendatang.",
  },

  // Senam Pagi
  {
    id: 22,
    judul: "Senam Pagi Bersama Warga",
    kategori: "Kesehatan",
    tanggal: "2024-11-22",
    gambar: "/images/galeri/Senam Pagi/senampagi1.jpeg",
    deskripsi: "Kegiatan senam pagi rutin yang diikuti oleh masyarakat untuk menjaga kesehatan dan kebugaran tubuh.",
  },
  {
    id: 23,
    judul: "Olahraga Sehat Masyarakat Desa",
    kategori: "Kesehatan",
    tanggal: "2024-11-23",
    gambar: "/images/galeri/Senam Pagi/senampagi2.jpeg",
    deskripsi: "Gerakan sehat melalui senam pagi yang dilaksanakan setiap hari Jumat sebagai bagian dari program desa sehat.",
  },

  // Sosialisasi
  {
    id: 24,
    judul: "Sosialisasi Program Pemerintah",
    kategori: "Pemerintahan",
    tanggal: "2024-12-10",
    gambar: "/images/galeri/Sosialisasi/sosialisasi1.jpeg",
    deskripsi: "Sosialisasi program-program pemerintah pusat dan daerah kepada masyarakat untuk meningkatkan partisipasi dan pemahaman warga.",
  },
  {
    id: 25,
    judul: "Edukasi Kesehatan Masyarakat",
    kategori: "Kesehatan",
    tanggal: "2024-12-11",
    gambar: "/images/galeri/Sosialisasi/sosialisasi2.jpeg",
    deskripsi: "Sosialisasi kesehatan tentang pola hidup sehat dan pencegahan penyakit yang disampaikan oleh tenaga kesehatan.",
  },
  {
    id: 26,
    judul: "Penyuluhan Pengembangan UMKM",
    kategori: "Ekonomi",
    tanggal: "2024-12-12",
    gambar: "/images/galeri/Sosialisasi/sosialisasi3.jpeg",
    deskripsi: "Sosialisasi dan pelatihan pengembangan UMKM untuk meningkatkan kapasitas pelaku usaha lokal di Desa Sukadana.",
  },
  {
    id: 27,
    judul: "Sosialisasi Keamanan dan Ketertiban",
    kategori: "Pemerintahan",
    tanggal: "2024-12-13",
    gambar: "/images/galeri/Sosialisasi/sosialisasi4.jpeg",
    deskripsi: "Sosialisasi tentang pentingnya menjaga keamanan dan ketertiban lingkungan untuk menciptakan desa yang aman dan nyaman.",
  },
  {
    id: 28,
    judul: "Workshop Peningkatan Kapasitas Warga",
    kategori: "Ekonomi",
    tanggal: "2024-12-14",
    gambar: "/images/galeri/Sosialisasi/sosialisasi5.jpeg",
    deskripsi: "Workshop dan pelatihan untuk meningkatkan keterampilan dan kapasitas masyarakat dalam berbagai bidang.",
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
// Kategori dihapus karena jumlah UMKM sedikit

// ============================================
// KATEGORI WISATA
// ============================================
export const kategoriWisata = [
  "Wisata Religi",
];
