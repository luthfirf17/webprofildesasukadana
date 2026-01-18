import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiLocationMarker, HiClock, HiTicket, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { FaMosque, FaMapMarkerAlt, FaBook, FaMountain, FaInfoCircle } from 'react-icons/fa';
import SectionTitle from '../components/UI/SectionTitle';
import { wisataData } from '../data/desaData';

const WisataPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const wisata = wisataData[0]; // Geger Beas - satu-satunya wisata

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === wisata.gambar.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? wisata.gambar.length - 1 : prev - 1
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-cream-100">
      {/* Hero Header dengan Image Slider */}
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[75vh] overflow-hidden">
        {/* Image Slider */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            {wisata.gambar.map((img, index) => (
              index === currentImageIndex && (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={img}
                    alt={`${wisata.nama} - ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"%3E%3Crect fill="%23567d52" width="1920" height="1080"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="48" text-anchor="middle" x="960" y="540" dy=".3em"%3EGeger Beas%3C/text%3E%3C/svg%3E';
                    }}
                  />
                </motion.div>
              )
            ))}
          </AnimatePresence>
          
          {/* Gradient Overlay - Softer */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-800/50 to-transparent"></div>
          
          {/* Navigation Arrows */}
          {wisata.gambar.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-forest-600/80 hover:scale-110 transition-all duration-300 z-10 group border border-white/20"
                aria-label="Previous image"
              >
                <HiChevronLeft className="text-2xl md:text-3xl group-hover:-translate-x-1 transition-transform duration-300" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-forest-600/80 hover:scale-110 transition-all duration-300 z-10 group border border-white/20"
                aria-label="Next image"
              >
                <HiChevronRight className="text-2xl md:text-3xl group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              {/* Image Indicators */}
              <div className="absolute bottom-24 md:bottom-28 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
                {wisata.gambar.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToImage(index)}
                    className={`h-2 md:h-2.5 rounded-full transition-all duration-500 ${
                      index === currentImageIndex
                        ? 'bg-white w-10 md:w-16 shadow-lg'
                        : 'bg-white/40 hover:bg-white/70 w-2 md:w-2.5'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Header Content */}
        <div className="absolute inset-0 flex items-end pb-24 md:pb-28 lg:pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="inline-block bg-gradient-to-r from-forest-600 to-forest-700 text-white px-5 py-2.5 rounded-full text-sm md:text-base font-semibold mb-5 shadow-xl border border-forest-500/30"
              >
                ✨ {wisata.kategori}
              </motion.span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold text-white mb-5 drop-shadow-2xl">
                {wisata.nama}
              </h1>
              <div className="flex flex-wrap items-center gap-3 md:gap-5 text-cream-100">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="flex items-center gap-2 text-base md:text-lg bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
                >
                  <HiLocationMarker className="text-xl md:text-2xl text-yellow-400" />
                  <span className="drop-shadow-lg font-medium">{wisata.lokasi}</span>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="flex items-center gap-2 text-base md:text-lg bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
                >
                  <FaMosque className="text-lg md:text-xl text-yellow-400" />
                  <span className="drop-shadow-lg font-medium">Situs Religi Bersejarah</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="relative -mt-16 md:-mt-20 lg:-mt-24 z-20 mb-12 md:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-white rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-cream-100"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-forest-100 to-forest-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <HiClock className="text-3xl md:text-4xl text-forest-600" />
                </div>
                <div>
                  <p className="text-sm text-primary-500 mb-1.5 font-medium">Jam Buka</p>
                  <p className="font-bold text-primary-800 text-lg md:text-xl">{wisata.jamBuka}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-white rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-cream-100"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <HiTicket className="text-3xl md:text-4xl text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-primary-500 mb-1.5 font-medium">Tiket Masuk</p>
                  <p className="font-bold text-primary-800 text-lg md:text-xl">{wisata.tiketMasuk}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-white rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-cream-100"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <FaMapMarkerAlt className="text-2xl md:text-3xl text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-primary-500 mb-1.5 font-medium">Lokasi</p>
                  <p className="font-bold text-primary-800 text-base md:text-lg">Kampung Ambarayah</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Column - Main Story */}
            <div className="lg:col-span-2 space-y-8 md:space-y-12">
              {/* Intro */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-white to-cream-50 rounded-3xl p-8 md:p-12 shadow-xl border border-cream-200/50 hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-1.5 h-16 bg-gradient-to-b from-forest-600 via-forest-500 to-forest-400 rounded-full shadow-lg"></div>
                  <div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-800 mb-2">
                      Wisata Religi Sukadana
                    </h2>
                    <p className="text-forest-600 font-medium flex items-center gap-2">
                      <FaInfoCircle className="text-forest-500" />
                      Sejarah & Kearifan Lokal
                    </p>
                  </div>
                </div>
                <div className="prose prose-lg max-w-none">
                  <p className="text-primary-700 leading-relaxed text-base md:text-lg">
                    <span className="font-semibold text-forest-700 bg-forest-50 px-2 py-0.5 rounded">Kampung Ambarayah</span> merupakan salah satu kampung yang berada di <span className="font-semibold text-forest-700">Desa Sukadana, Kecamatan Pagerageung, Kabupaten Tasikmalaya</span>. Di kampung inilah terdapat sebuah <span className="bg-yellow-100 px-2.5 py-1 rounded-lg font-semibold text-primary-800 border border-yellow-200">situs religi bersejarah</span> yang dikenal dengan nama <span className="text-forest-700 font-bold text-xl md:text-2xl bg-forest-50 px-2 py-0.5 rounded">Geger Beas</span>, sebuah peninggalan masa lampau yang hingga kini masih <span className="font-semibold text-forest-600">dijaga dan dihormati</span> oleh masyarakat setempat.
                  </p>
                </div>
              </motion.div>

              {/* Artikel Lengkap */}
              {wisata.artikelLengkap.map((artikel, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                  onMouseEnter={() => setActiveSection(index)}
                  className={`bg-gradient-to-br from-white to-cream-50 rounded-3xl p-8 md:p-12 shadow-xl border border-cream-200/50 hover:shadow-2xl hover:border-forest-200 transition-all duration-500 ${activeSection === index ? 'ring-2 ring-forest-300/50' : ''}`}
                >
                  <div className="flex items-start gap-5 mb-8">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-forest-600 via-forest-500 to-forest-700 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {index === 0 && <FaBook className="text-white text-lg md:text-xl" />}
                      {index === 1 && <FaMosque className="text-white text-lg md:text-xl" />}
                      {index === 2 && <FaMountain className="text-white text-lg md:text-xl" />}
                      {index === 3 && <FaMapMarkerAlt className="text-white text-lg md:text-xl" />}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary-800 mt-2 leading-tight">
                      {artikel.judul}
                    </h3>
                  </div>
                  
                  <div className="prose max-w-none">
                    {index === 0 && (
                      <p className="text-primary-700 leading-relaxed text-base md:text-lg">
                        Geger Beas dipercaya sebagai lokasi <span className="bg-yellow-100 px-2 py-0.5 rounded font-semibold">maqom seorang tokoh Islam</span> bernama <span className="font-bold text-forest-700">Eyang Sumpena</span> atau <span className="font-bold text-forest-700">Eyang Sukma</span>, yang berperan dalam <span className="font-semibold">penyebaran ajaran Islam</span> di wilayah Pagerageung dan sekitarnya. Menurut penuturan juru kunci serta cerita yang diwariskan secara turun-temurun, nama <span className="font-bold text-xl md:text-2xl text-forest-700">"Geger Beas"</span> berasal dari kata <span className="italic font-semibold">beas</span> yang berarti <span className="font-semibold">beras</span>. Dahulu, kawasan ini diyakini sebagai <span className="bg-cream-200 px-2 py-0.5 rounded font-semibold">tempat berkumpulnya hasil panen beras masyarakat</span>, yang kemudian menjadi bagian dari sejarah dan penamaan situs tersebut.
                      </p>
                    )}
                    
                    {index === 1 && (
                      <p className="text-primary-700 leading-relaxed text-base md:text-lg">
                        Petilasan Geger Beas dikenal sebagai <span className="bg-yellow-100 px-2 py-0.5 rounded font-semibold">tempat singgah para tokoh pendiri dan penyebar agama</span> di wilayah Sukadana. Nama Geger Beas juga merujuk pada sebuah <span className="font-semibold">peristiwa penting di masa lalu</span> yang berkaitan dengan keberadaan beras sebagai sumber kehidupan masyarakat. Nilai sejarah inilah yang menjadikan Geger Beas tidak hanya sebagai <span className="font-semibold text-forest-700">tempat ziarah</span>, tetapi juga sebagai <span className="bg-cream-200 px-2 py-0.5 rounded font-semibold">simbol kearifan lokal dan perjuangan para leluhur</span>.
                      </p>
                    )}
                    
                    {index === 2 && (
                      <p className="text-primary-700 leading-relaxed text-base md:text-lg">
                        Secara geografis, Situs Geger Beas berada di kawasan <span className="font-bold text-forest-700 text-xl md:text-2xl">Bukit Kembar Geger Beas</span>, yang terdiri dari <span className="font-semibold">dua bukit dengan kontur dan ketinggian yang hampir sama</span>. Bukit di bagian selatan dikenal sebagai <span className="bg-yellow-100 px-2 py-0.5 rounded font-semibold">Geger Beas Kidul</span>, sementara bukit di sisi utara disebut <span className="bg-yellow-100 px-2 py-0.5 rounded font-semibold">Geger Beas Kaler</span>. Bukit Geger Beas Kidul diyakini sebagai <span className="font-semibold text-forest-700">kebuyutan Eyang Sumpena</span>. Berdasarkan cerita lisan masyarakat dan sumber tertulis dalam buku <span className="italic font-semibold">"Pagerageung dari Masa ke Masa"</span>, Eyang Sukma dipercaya merupakan tokoh dari <span className="font-bold text-forest-700">Demak</span> berpangkat <span className="bg-cream-200 px-2 py-0.5 rounded font-semibold">Senopati</span> yang bergabung dengan <span className="font-semibold">pasukan Islam Cirebon</span>.
                      </p>
                    )}
                    
                    {index === 3 && (
                      <p className="text-primary-700 leading-relaxed text-base md:text-lg">
                        Hingga kini, Geger Beas <span className="font-semibold">ramai dikunjungi para peziarah</span>, terutama pada waktu-waktu tertentu, untuk <span className="bg-yellow-100 px-2 py-0.5 rounded font-semibold">berdoa, berziarah, serta mengambil hikmah</span> dari nilai spiritual dan sejarah yang ada. Pemerintah desa bersama masyarakat terus <span className="font-semibold text-forest-700">bergotong royong menjaga dan mengembangkan</span> Situs Geger Beas sebagai <span className="bg-cream-200 px-2 py-0.5 rounded font-semibold">destinasi wisata religi dan budaya</span>, sekaligus upaya <span className="font-semibold">melestarikan warisan sejarah Desa Sukadana</span> untuk generasi mendatang.
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column - Info Sidebar */}
            <div className="space-y-6 lg:space-y-8">
              {/* Tokoh Bersejarah */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                className="bg-gradient-to-br from-forest-700 via-forest-800 to-forest-900 rounded-3xl p-8 md:p-10 text-white shadow-2xl border border-forest-600/30 hover:shadow-forest-500/20 transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <FaMosque className="text-xl" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold">Tokoh Bersejarah</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-cream-200 text-sm mb-1">Nama</p>
                    <p className="font-bold text-lg md:text-xl">{wisata.sejarah.tokoh}</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-cream-200 text-sm mb-1">Asal</p>
                    <p className="font-semibold text-base md:text-lg">{wisata.sejarah.asal}</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-cream-200 text-sm mb-1">Pangkat</p>
                    <p className="font-semibold text-base md:text-lg">{wisata.sejarah.pangkat}</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-cream-200 text-sm mb-2">Peran</p>
                    <p className="text-sm md:text-base leading-relaxed">{wisata.sejarah.peran}</p>
                  </div>
                </div>
              </motion.div>

              {/* Informasi Geografis */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                className="bg-gradient-to-br from-white via-cream-50 to-forest-50/30 rounded-3xl p-8 md:p-10 shadow-xl border border-forest-100/50 hover:shadow-2xl hover:border-forest-300 transition-all duration-500 overflow-hidden relative"
              >
                {/* Decorative background */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-forest-200/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-forest-300/10 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <motion.div 
                      className="w-12 h-12 bg-gradient-to-br from-forest-500 to-forest-700 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <FaMountain className="text-xl text-white" />
                    </motion.div>
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-primary-800">Informasi Geografis</h3>
                  </div>
                  
                  <div className="space-y-5">
                    <motion.div
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="bg-gradient-to-r from-forest-50 to-white rounded-2xl p-5 border border-forest-200/50 hover:border-forest-300 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-forest-500 rounded-full"></div>
                        <p className="text-forest-600 text-sm font-semibold uppercase tracking-wide">Kawasan</p>
                      </div>
                      <p className="font-bold text-forest-700 text-base md:text-lg pl-4">{wisata.geografis.nama}</p>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="bg-gradient-to-r from-forest-50 to-white rounded-2xl p-5 border border-forest-200/50 hover:border-forest-300 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-forest-500 rounded-full"></div>
                        <p className="text-forest-600 text-sm font-semibold uppercase tracking-wide">Bukit Selatan</p>
                      </div>
                      <p className="font-bold text-primary-800 text-sm md:text-base pl-4">{wisata.geografis.bukitSelatan}</p>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="bg-gradient-to-r from-forest-50 to-white rounded-2xl p-5 border border-forest-200/50 hover:border-forest-300 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-forest-500 rounded-full"></div>
                        <p className="text-forest-600 text-sm font-semibold uppercase tracking-wide">Bukit Utara</p>
                      </div>
                      <p className="font-bold text-primary-800 text-sm md:text-base pl-4">{wisata.geografis.bukitUtara}</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Fasilitas */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                className="bg-gradient-to-br from-white via-cream-50 to-forest-50/30 rounded-3xl p-8 md:p-10 shadow-xl border border-forest-100/50 hover:shadow-2xl hover:border-forest-300 transition-all duration-500 overflow-hidden relative"
              >
                {/* Decorative background */}
                <div className="absolute top-0 left-0 w-40 h-40 bg-forest-200/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-forest-300/10 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <motion.div 
                      className="w-12 h-12 bg-gradient-to-br from-forest-500 to-forest-700 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-xl text-white font-bold">✓</span>
                    </motion.div>
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-primary-800">Fasilitas Tersedia</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {wisata.fasilitas.map((fasilitas, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.4 }}
                        whileHover={{ x: 6, scale: 1.02 }}
                        className="group flex items-center gap-4 bg-gradient-to-r from-forest-50 via-white to-cream-50 text-forest-700 px-5 py-4 rounded-xl border border-forest-200/50 hover:border-forest-400 hover:shadow-lg transition-all duration-300 cursor-pointer"
                      >
                        <div className="w-8 h-8 bg-gradient-to-br from-forest-500 to-forest-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-md">
                          <span className="text-white text-lg font-bold">✓</span>
                        </div>
                        <span className="text-sm md:text-base font-semibold text-primary-800 group-hover:text-forest-700 transition-colors duration-300">{fasilitas}</span>
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-2 h-2 bg-forest-500 rounded-full"></div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-forest-800 via-primary-900 to-forest-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 md:w-[600px] md:h-[600px] bg-forest-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 md:w-[600px] md:h-[600px] bg-yellow-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary-900 px-8 py-3 rounded-full text-sm md:text-base font-bold shadow-2xl border-2 border-yellow-300/50 hover:scale-105 transition-transform duration-300">
                ⭐ Destinasi Wisata Unggulan
              </span>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Kunjungi Geger Beas
            </motion.h2>
            
            <motion.p 
              className="text-cream-100 text-lg md:text-xl lg:text-2xl mb-10 leading-relaxed max-w-3xl mx-auto font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Nikmati kedamaian dan keberkahan dari situs religi bersejarah Geger Beas. 
              Mari berziarah, berdoa, dan mengambil hikmah dari warisan spiritual leluhur 
              di Desa Sukadana.
            </motion.p>
            
            <motion.div 
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-10 max-w-3xl mx-auto border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-2xl">💡</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-yellow-300 text-lg md:text-xl mb-3">Catatan Penting</p>
                  <p className="text-cream-50 text-base md:text-lg leading-relaxed">
                    Mohon untuk menjaga <span className="font-semibold text-yellow-200">kebersihan</span>, <span className="font-semibold text-yellow-200">kesucian</span>, dan <span className="font-semibold text-yellow-200">kekhusyukan</span> tempat. 
                    Hormati nilai spiritual dan budaya setempat selama berkunjung.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WisataPage;
