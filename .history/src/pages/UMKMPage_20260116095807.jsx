import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiLocationMarker, HiSearch, HiTrendingUp, HiGlobeAlt, HiUsers, HiCheckCircle, HiChevronLeft, HiChevronRight, HiX } from 'react-icons/hi';
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';
import SectionTitle from '../components/UI/SectionTitle';
import Card, { CardImage, CardContent, CardTitle, CardDescription, CardBadge } from '../components/UI/Card';
import Button from '../components/UI/Button';
import { umkmData, desaInfo } from '../data/desaData';

// Image Carousel Component
const ImageCarousel = ({ images, alt }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = images.length - 1;
      if (nextIndex >= images.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // Jika hanya ada 1 gambar, tampilkan static
  if (!images || images.length === 0) {
    return (
      <div className="relative h-64 bg-primary-100 flex items-center justify-center">
        <span className="text-4xl">🏪</span>
      </div>
    );
  }

  if (images.length === 1) {
    return (
      <div className="relative h-64 overflow-hidden">
        <img
          src={images[0]}
          alt={alt}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23b8895a" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="20" text-anchor="middle" x="200" y="150" dy=".3em"%3EUMKM%3C/text%3E%3C/svg%3E';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      </div>
    );
  }

  return (
    <div className="relative h-64 overflow-hidden group">
      {/* Swipe Hint - Only show on first image */}
      {currentIndex === 0 && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 pointer-events-none md:hidden"
        >
          <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-semibold text-primary-800 flex items-center gap-2">
            <span>👈</span>
            <span>Geser untuk melihat foto lain</span>
            <span>👉</span>
          </div>
        </motion.div>
      )}

      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${alt} - ${currentIndex + 1}`}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);

            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className="absolute w-full h-full object-cover cursor-grab active:cursor-grabbing"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23b8895a" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="20" text-anchor="middle" x="200" y="150" dy=".3em"%3EUMKM%3C/text%3E%3C/svg%3E';
          }}
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none"></div>

      {/* Navigation Buttons */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
        aria-label="Previous image"
      >
        <HiChevronLeft className="text-xl" />
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
        aria-label="Next image"
      >
        <HiChevronRight className="text-xl" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex 
                ? 'bg-white w-6' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Image Counter */}
      <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full z-10">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

// Modal Detail UMKM
const UMKMDetailModal = ({ umkm, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !umkm) return null;

  const images = umkm.galeri || [umkm.foto];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-cream-200 px-6 py-4 flex items-center justify-between z-10">
            <div className="flex-1">
              <h2 className="text-2xl font-heading font-bold text-primary-900">
                {umkm.nama}
              </h2>
              <p className="text-sm text-primary-600 mt-1 flex items-center gap-2">
                <span>📅</span>
                Berdiri sejak {umkm.tahunBerdiri}
                {umkm.featured && (
                  <span className="ml-2 bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full font-semibold">
                    ⭐ Unggulan
                  </span>
                )}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-cream-100 transition-colors flex-shrink-0"
              aria-label="Close"
            >
              <HiX className="text-2xl text-primary-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Gallery */}
            <div className="mb-6">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  src={images[currentImageIndex]}
                  alt={`${umkm.nama} - ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23b8895a" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="20" text-anchor="middle" x="200" y="150" dy=".3em"%3EUMKM%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                {images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/60 text-white text-sm px-3 py-1.5 rounded-full">
                    {currentImageIndex + 1} / {images.length}
                  </div>
                )}
              </div>
              
              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        idx === currentImageIndex
                          ? 'border-forest-500 ring-2 ring-forest-200'
                          : 'border-transparent hover:border-cream-300'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Pemilik */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-primary-700 mb-1 flex items-center gap-2">
                    <span>👤</span>
                    Pemilik
                  </p>
                  <p className="text-base text-primary-900 font-medium">{umkm.pemilik}</p>
                </div>

                {/* Alamat */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                    <HiLocationMarker />
                    Alamat
                  </p>
                  <p className="text-sm text-primary-900 leading-relaxed">{umkm.alamat}</p>
                </div>

                {/* Produk */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                    <span>📦</span>
                    Produk Unggulan
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {umkm.produk.map((produk, idx) => (
                      <span
                        key={idx}
                        className="bg-white text-forest-700 px-3 py-1.5 rounded-full text-sm font-medium border border-forest-200"
                      >
                        {produk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Deskripsi */}
                <div className="bg-gradient-to-br from-primary-50 to-forest-50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                    <span>📝</span>
                    Deskripsi
                  </p>
                  <p className="text-sm text-primary-900 leading-relaxed">
                    {umkm.deskripsi}
                  </p>
                </div>

                {/* Detail (if exists) */}
                {umkm.detail && (
                  <div className="bg-gradient-to-br from-forest-50 to-primary-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                      <span>ℹ️</span>
                      Informasi Detail
                    </p>
                    <p className="text-sm text-primary-900 leading-relaxed">
                      {umkm.detail}
                    </p>
                  </div>
                )}

                {/* Sertifikasi */}
                {umkm.sertifikasi && umkm.sertifikasi.length > 0 && (
                  <div className="bg-green-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-green-700 mb-2 flex items-center gap-2">
                      <HiCheckCircle />
                      Sertifikasi
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {umkm.sertifikasi.map((sertif, idx) => (
                        <span
                          key={idx}
                          className="bg-white text-green-700 px-3 py-1.5 rounded-full text-sm font-medium border border-green-300"
                        >
                          ✓ {sertif}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-cream-200">
              <a
                href={`https://wa.me/6282395378578?text=Halo, saya tertarik dengan produk ${umkm.nama}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <FaWhatsapp className="text-xl" />
                <span>Hubungi via WhatsApp</span>
              </a>
              <button
                onClick={onClose}
                className="sm:w-auto px-6 py-3 border-2 border-primary-200 text-primary-700 rounded-lg font-semibold hover:bg-cream-50 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const UMKMPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUMKM, setSelectedUMKM] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDetailModal = (umkm) => {
    setSelectedUMKM(umkm);
    setIsModalOpen(true);
  };

  const closeDetailModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedUMKM(null), 300);
  };

  // Filter UMKM berdasarkan pencarian
  const filteredUMKM = umkmData.filter(umkm => {
    const matchSearch = umkm.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       umkm.deskripsi.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       umkm.pemilik.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-800 to-forest-800 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              UMKM Desa Sukadana
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto">
              Dukung produk lokal dan ekonomi desa dengan berbelanja dari UMKM kami
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kerupuk Kulit Highlight Section */}
      <section className="py-16 bg-gradient-to-br from-primary-600 via-primary-700 to-forest-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <span>⭐</span>
              <span>Komoditas Unggulan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Sentra Kerupuk Kulit Priangan Timur
            </h2>
            <p className="text-cream-200 text-lg max-w-3xl mx-auto">
              Desa Sukadana dikenal sebagai sentra produksi kerupuk kulit terbesar di wilayah Tasikmalaya Utara,
              dengan industri yang telah berkembang lebih dari 30 tahun
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <HiTrendingUp className="text-2xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">30+</h3>
              <p className="text-cream-200">Tahun Berdiri</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-white">🏭</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">4</h3>
              <p className="text-cream-200">Pabrik Besar</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-white">⚡</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">500 kg</h3>
              <p className="text-cream-200">Kapasitas/Hari</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <HiGlobeAlt className="text-2xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Ekspor</h3>
              <p className="text-cream-200">Malaysia & Brunei</p>
            </motion.div>
          </div>

          {/* Info Boxes */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <HiUsers className="text-2xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Dampak Ekonomi</h4>
                  <p className="text-cream-200 leading-relaxed">
                    Menyerap ratusan tenaga kerja lokal dan memberdayakan ibu-ibu rumah tangga 
                    dengan penghasilan ratusan ribu rupiah per minggu. Perputaran uang mencapai 
                    ratusan juta rupiah per bulan.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl text-white">📍</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Jangkauan Pasar</h4>
                  <p className="text-cream-200 leading-relaxed">
                    Produk telah menembus pasar lokal (Tasikmalaya, Ciamis), nasional 
                    (Jakarta, Bandung, Semarang, Surabaya), hingga ekspor ke Malaysia 
                    dan Brunei Darussalam.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-soft p-4 sm:p-6">
            {/* Stats Info */}
            <div className="mb-6 pb-6 border-b border-cream-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                <div className="text-center p-3 bg-primary-50 rounded-xl">
                  <div className="text-2xl sm:text-3xl font-bold text-primary-900">{umkmData.length}</div>
                  <div className="text-xs sm:text-sm text-primary-600">Total UMKM</div>
                </div>
                <div className="text-center p-3 bg-forest-50 rounded-xl">
                  <div className="text-2xl sm:text-3xl font-bold text-forest-900">{umkmData.filter(u => u.featured).length}</div>
                  <div className="text-xs sm:text-sm text-forest-600">Unggulan</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-xl">
                  <div className="text-2xl sm:text-3xl font-bold text-yellow-900">5</div>
                  <div className="text-xs sm:text-sm text-yellow-600">Kerupuk Kulit</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-xl">
                  <div className="text-2xl sm:text-3xl font-bold text-green-900">{umkmData.filter(u => u.sertifikasi && u.sertifikasi.length > 0).length}</div>
                  <div className="text-xs sm:text-sm text-green-600">Bersertifikat</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              {/* Search */}
              <div className="relative w-full md:w-96">
                <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 text-lg sm:text-xl" />
                <input
                  type="text"
                  placeholder="Cari UMKM..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 sm:pl-12 pr-4 py-3 text-sm sm:text-base border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all"
                />
              </div>
              {searchTerm && (
                <p className="mt-3 text-xs sm:text-sm text-primary-600">
                  Ditemukan <span className="font-bold text-forest-600">{filteredUMKM.length}</span> UMKM
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* UMKM Grid */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredUMKM.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredUMKM.map((umkm, index) => (
                <motion.div
                  key={umkm.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <Card 
                    className="group h-full shadow-soft hover:shadow-elevated transition-all duration-300 overflow-hidden cursor-pointer hover:scale-[1.02]"
                    onClick={() => openDetailModal(umkm)}
                  >
                    {/* Image Carousel */}
                    <div className="relative">
                      <ImageCarousel 
                        images={umkm.galeri || [umkm.foto]} 
                        alt={umkm.nama}
                      />
                      
                      {/* Featured Badge */}
                      {umkm.featured && (
                        <div className="absolute top-3 right-3 z-10">
                          <span className="bg-yellow-500 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
                            ⭐ Unggulan
                          </span>
                        </div>
                      )}
                      
                      {/* Tahun Berdiri */}
                      <div className="absolute bottom-3 left-3 z-10">
                        <span className="bg-white/95 backdrop-blur-sm text-primary-800 text-xs sm:text-sm px-3 py-1.5 rounded-lg font-semibold shadow-md">
                          📅 Berdiri {umkm.tahunBerdiri}
                        </span>
                      </div>
                    </div>
                    
                    <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6">
                      <div>
                        <CardTitle className="mb-2 line-clamp-2 text-base sm:text-lg group-hover:text-forest-700 transition-colors">
                          {umkm.nama}
                        </CardTitle>
                        <p className="text-primary-600 text-xs sm:text-sm font-medium flex items-center gap-2">
                          <span className="text-primary-400">👤</span>
                          <span className="truncate">{umkm.pemilik}</span>
                        </p>
                      </div>
                      
                      <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                        {umkm.deskripsi}
                      </CardDescription>
                      
                      {/* Products */}
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                          <span>📦</span>
                          Produk Unggulan:
                        </p>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {umkm.produk.map((produk, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-gradient-to-r from-forest-50 to-forest-100 text-forest-700 px-2.5 py-1 rounded-full font-medium border border-forest-200"
                            >
                              {produk}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Sertifikasi */}
                      {umkm.sertifikasi && umkm.sertifikasi.length > 0 && (
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                            <HiCheckCircle className="text-green-500" />
                            Sertifikasi:
                          </p>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {umkm.sertifikasi.map((sertif, idx) => (
                              <span
                                key={idx}
                                className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium border border-green-200"
                              >
                                ✓ {sertif}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Gallery Info */}
                      {umkm.galeri && umkm.galeri.length > 1 && (
                        <div className="bg-cream-50 rounded-lg p-2.5 border border-cream-200">
                          <p className="text-xs text-primary-600 flex items-center gap-2">
                            <span>🖼️</span>
                            <span>{umkm.galeri.length} foto tersedia - geser untuk melihat</span>
                          </p>
                        </div>
                      )}

                      {/* Click to View */}
                      <div className="bg-gradient-to-r from-forest-100 to-primary-100 rounded-lg p-2.5 border border-forest-200">
                        <p className="text-xs text-forest-700 font-semibold flex items-center gap-2 justify-center">
                          <span>👆</span>
                          <span>Klik untuk melihat detail lengkap</span>
                        </p>
                      </div>

                      {/* Location */}
                      <div className="pt-3 sm:pt-4 border-t border-cream-200">
                        <div className="flex items-start gap-2 text-primary-600">
                          <HiLocationMarker className="text-primary-400 mt-0.5 flex-shrink-0 text-lg" />
                          <span className="text-xs sm:text-sm line-clamp-2">{umkm.alamat}</span>
                        </div>
                      </div>

                      {/* Detail Info - Expandable */}
                      {umkm.detail && (
                        <div className="pt-3 sm:pt-4 border-t border-cream-200">
                          <details className="group/detail">
                            <summary className="cursor-pointer text-xs sm:text-sm font-semibold text-forest-600 hover:text-forest-700 flex items-center gap-2">
                              <span>📖</span>
                              <span>Lihat Detail Lengkap</span>
                              <span className="ml-auto text-xs group-open/detail:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="mt-3 text-xs sm:text-sm text-primary-700 leading-relaxed">
                              {umkm.detail}
                            </p>
                          </details>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔍</span>
              </div>
              <h3 className="text-2xl font-heading font-semibold text-primary-800 mb-2">
                UMKM Tidak Ditemukan
              </h3>
              <p className="text-primary-600">
                Coba ubah kata kunci pencarian Anda
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-forest-700 to-forest-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Ingin Mendaftarkan UMKM Anda?
            </h2>
            <p className="text-cream-200 text-lg mb-8">
              Hubungi kantor desa untuk mendaftarkan usaha Anda dan bergabung 
              dengan komunitas UMKM Desa Sukadana
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6282395378578?text=Halo, saya ingin mendaftarkan UMKM di Desa Sukadana"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <FaWhatsapp className="text-2xl" />
                <span>WhatsApp Kantor Desa</span>
              </a>
              <a
                href="tel:0265754063"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-cream-50 text-primary-800 px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <FaPhone className="text-xl" />
                <span>(0265) 754063</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detail Modal */}
      <UMKMDetailModal 
        umkm={selectedUMKM}
        isOpen={isModalOpen}
        onClose={closeDetailModal}
      />
    </div>
  );
};

export default UMKMPage;
