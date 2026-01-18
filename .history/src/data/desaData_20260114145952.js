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
    // Data aktual Desa Sukadana
    jumlahPenduduk: "4.086",
    pendudukLakiLaki: "2.027",
    pendudukPerempuan: "2.059",
    jumlahKK: "1.317",
    keluargaMiskin: "302", // 10% dari total KK
    luasWilayah: "319.529", // dalam hektar
    jumlahDusun: "3",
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
    // Berdasarkan Tingkat Pendidikan
    pendidikan: {
      tamatSD: 1825,
      tamatSMP: 662,
      tamatSMA: 453,
      diplomaII: 1,
      diplomaIII: 26,
      sarjanaS1: 53,
      magisterS2: 3,
    },

    // Berdasarkan Kelompok Umur
    kelompokUmur: [
      { kelompok: "0-5 tahun", lakiLaki: 159, perempuan: 163, total: 322 },
      { kelompok: "6-12 tahun", lakiLaki: 234, perempuan: 245, total: 479 },
      { kelompok: "13-15 tahun", lakiLaki: 97, perempuan: 100, total: 197 },
      { kelompok: "16-19 tahun", lakiLaki: 150, perempuan: 151, total: 301 },
      { kelompok: "20-24 tahun", lakiLaki: 161, perempuan: 180, total: 341 },
      { kelompok: "25-29 tahun", lakiLaki: 174, perempuan: 171, total: 345 },
      { kelompok: "30-34 tahun", lakiLaki: 172, perempuan: 134, total: 306 },
      { kelompok: "35-39 tahun", lakiLaki: 147, perempuan: 117, total: 264 },
      { kelompok: "40-44 tahun", lakiLaki: 137, perempuan: 137, total: 274 },
      { kelompok: "45-49 tahun", lakiLaki: 113, perempuan: 116, total: 229 },
      { kelompok: "50-54 tahun", lakiLaki: 113, perempuan: 148, total: 261 },
      { kelompok: "55-59 tahun", lakiLaki: 116, perempuan: 125, total: 241 },
      { kelompok: "60-64 tahun", lakiLaki: 110, perempuan: 111, total: 221 },
      { kelompok: ">65 tahun", lakiLaki: 156, perempuan: 164, total: 320 },
    ],

    // Berdasarkan Mata Pencaharian
    mataPencaharian: {
      pnsGuru: 13,
      tni: 1,
      pensiunanTNIPOLRI: 3,
      pensiunanPNS: 4,
      karyawanSwasta: 77,
      wiraswastaPengrajin: 10,
      pedagang: 299,
      petani: 65,
      buruhTani: 300,
      ustadz: 6,
      bidan: 1,
      pengrajin: 8,
      mahasiswa: 30,
      tki: 4,
      lainnya: 1714,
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
  // WILAYAH ADMINISTRASI
  // ============================================
  // Desa Sukadana memiliki 3 dusun
  dusun: [
    {
      nama: "Dusun Ambarayah",
      ketua: "Imin",
      jumlahRT: 6,
      jumlahRW: 2,
    },
    {
      nama: "Dusun Cikijing",
      ketua: "Dani Asyauri",
      jumlahRT: 6,
      jumlahRW: 2,
    },
    {
      nama: "Dusun Cimanglid",
      ketua: "Dea Asgara",
      jumlahRT: 6,
      jumlahRW: 2,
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
    nama: "Kerupuk Kulit H. Endang",
    kategori: "Kuliner",
    deskripsi: "Produksi kerupuk kulit sapi premium dengan cita rasa khas yang telah dipercaya puluhan tahun. Salah satu produsen terbesar di Kampung Ambarayah dengan jangkauan pasar hingga luar Jawa.",
    produk: ["Kerupuk Kulit Sapi Mentah", "Kerupuk Kulit Matang", "Dorokdok Premium"],
    pemilik: "H. Endang",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    telepon: "0812-xxxx-xxxx",
    foto: "/images/umkm/kerupuk-kulit-1.jpg",
    featured: true,
  },
  {
    id: 2,
    nama: "Kerupuk Kulit Ibu Siti",
    kategori: "Kuliner",
    deskripsi: "Home industry kerupuk kulit yang telah berdiri sejak 1985. Menggunakan bahan baku kulit sapi pilihan dengan proses pengolahan higienis dan modern menggunakan oven pengering.",
    produk: ["Kerupuk Kulit Mentah", "Kerupuk Kulit Goreng", "Kerupuk Kulit Bumbu"],
    pemilik: "Ibu Siti Maryam",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    telepon: "0813-xxxx-xxxx",
    foto: "/images/umkm/kerupuk-kulit-2.jpg",
    featured: true,
  },
  {
    id: 3,
    nama: "Kerupuk Kulit Sukadana Jaya",
    kategori: "Kuliner",
    deskripsi: "Pabrik kerupuk kulit skala menengah dengan kapasitas produksi hingga 100 kg per hari. Produk telah diekspor ke Malaysia dan Brunei Darussalam. Menerima pesanan dalam jumlah besar.",
    produk: ["Kerupuk Kulit Export Quality", "Kerupuk Kulit Premium", "Kerupuk Kulit Reguler"],
    pemilik: "Bapak Dedi Suryadi",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    telepon: "0821-xxxx-xxxx",
    foto: "/images/umkm/kerupuk-kulit-3.jpg",
    featured: true,
  },
  {
    id: 4,
    nama: "Kerupuk Kulit Bu Yayah",
    kategori: "Kuliner",
    deskripsi: "Usaha rumahan kerupuk kulit dengan proses tradisional yang tetap menjaga kualitas. Memberdayakan ibu-ibu rumah tangga di sekitar Kampung Ambarayah untuk pengemasan.",
    produk: ["Kerupuk Kulit Original", "Kerupuk Kulit Pedas", "Kerupuk Kulit Manis"],
    pemilik: "Ibu Yayah Rohaeti",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    telepon: "0857-xxxx-xxxx",
    foto: "/images/umkm/kerupuk-kulit-4.jpg",
    featured: true,
  },
  {
    id: 5,
    nama: "Kerupuk Kulit Ambarayah",
    kategori: "Kuliner",
    deskripsi: "Salah satu pelopor industri kerupuk kulit di Desa Sukadana. Memproduksi kerupuk kulit berkualitas dengan standar kebersihan tinggi dan harga bersaing untuk pasar lokal dan nasional.",
    produk: ["Kerupuk Kulit Putih", "Kerupuk Kulit Coklat", "Kerupuk Kulit Mix"],
    pemilik: "Bapak Asep Hermawan",
    alamat: "Kampung Ambarayah, Desa Sukadana",
    telepon: "0878-xxxx-xxxx",
    foto: "/images/umkm/kerupuk-kulit-5.jpg",
    featured: false,
  },
  {
    id: 6,
    nama: "Penggilingan Padi Sukadana",
    kategori: "Pertanian",
    deskripsi: "Penggilingan padi modern yang melayani petani lokal dengan hasil berkualitas dan harga yang adil.",
    produk: ["Beras Premium", "Beras Medium", "Dedak Padi"],
    pemilik: "Bapak Ujang Suherman",
    alamat: "Dusun Sukadana, Desa Sukadana",
    telepon: "0822-xxxx-xxxx",
    foto: "/images/umkm/penggilingan-padi.jpg",
    featured: false,
  },
  {
    id: 7,
    nama: "Warung Oleh-Oleh Khas Sukadana",
    kategori: "Kuliner",
    deskripsi: "Pusat oleh-oleh khas Desa Sukadana yang menjual berbagai produk kerupuk kulit dari berbagai produsen lokal. Lokasi strategis di pinggir jalan raya.",
    produk: ["Kerupuk Kulit Aneka Merek", "Oleh-oleh Khas", "Makanan Ringan Tradisional"],
    pemilik: "Ibu Euis Sumiati",
    alamat: "Jl. Raya Pagerageung, Desa Sukadana",
    telepon: "0819-xxxx-xxxx",
    foto: "/images/umkm/warung-oleh-oleh.jpg",
    featured: false,
  },
  {
    id: 8,
    nama: "Kerajinan Bambu Sukadana",
    kategori: "Kerajinan",
    deskripsi: "Usaha kerajinan berbahan bambu dengan produk-produk unik dan berkualitas. Cocok untuk dekorasi rumah dan souvenir.",
    produk: ["Anyaman Bambu", "Furniture Bambu", "Hiasan Bambu"],
    pemilik: "Bapak Cecep Saepulloh",
    alamat: "Dusun Cikijing, Desa Sukadana",
    telepon: "0856-xxxx-xxxx",
    foto: "/images/umkm/kerajinan-bambu.jpg",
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
  "Wisata Religi",
];
