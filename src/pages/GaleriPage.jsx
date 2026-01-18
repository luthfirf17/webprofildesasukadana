import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiCalendar, HiTag, HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import { galeriData } from '../data/desaData';

const GaleriPage = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedImage, setSelectedImage] = useState(null);

  // Get unique categories
  const categories = ['Semua', ...new Set(galeriData.map(item => item.kategori))];

  // Filter galeri
  const filteredGaleri = galeriData.filter(item =>
    selectedCategory === 'Semua' || item.kategori === selectedCategory
  );

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  // Navigation functions for modal
  const navigateImage = (direction) => {
    const currentIndex = filteredGaleri.findIndex(item => item.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = currentIndex === filteredGaleri.length - 1 ? 0 : currentIndex + 1;
    } else {
      newIndex = currentIndex === 0 ? filteredGaleri.length - 1 : currentIndex - 1;
    }
    
    setSelectedImage(filteredGaleri[newIndex]);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!selectedImage) return;
    
    if (e.key === 'ArrowRight') {
      navigateImage('next');
    } else if (e.key === 'ArrowLeft') {
      navigateImage('prev');
    } else if (e.key === 'Escape') {
      setSelectedImage(null);
    }
  };

  return (
    <div className="min-h-screen" onKeyDown={handleKeyDown} tabIndex={0}>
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
              Galeri Kegiatan Desa
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto mb-4">
              Dokumentasi berbagai kegiatan dan momen berharga di Desa Sukadana
            </p>
            <div className="flex items-center justify-center gap-3 text-cream-100">
              <span className="text-3xl font-bold">{galeriData.length}</span>
              <span className="text-lg">Foto Dokumentasi</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => {
                const count = category === 'Semua' 
                  ? galeriData.length 
                  : galeriData.filter(item => item.kategori === category).length;
                
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`group px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-primary-500 to-forest-600 text-white shadow-card scale-105'
                        : 'bg-cream-100 text-primary-700 hover:bg-cream-200 hover:scale-105'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {category}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        selectedCategory === category
                          ? 'bg-white/20 text-white'
                          : 'bg-primary-100 text-primary-600'
                      }`}>
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Galeri Grid - Masonry Style */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {filteredGaleri.length > 0 ? (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredGaleri.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.03, duration: 0.4 }}
                    onClick={() => setSelectedImage(item)}
                    className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elevated transition-all duration-500 cursor-pointer bg-white"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={item.gambar}
                        alt={item.judul}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23567d52" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="18" text-anchor="middle" x="200" y="150" dy=".3em"%3EFoto Kegiatan%3C/text%3E%3C/svg%3E';
                        }}
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Badge */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="bg-gradient-to-r from-forest-600 to-forest-700 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg backdrop-blur-sm">
                          {item.kategori}
                        </span>
                      </div>

                      {/* View Icon */}
                      <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <span className="text-primary-700 text-lg">🔍</span>
                        </div>
                      </div>

                      {/* Content on Hover */}
                      <div className="absolute inset-0 p-5 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <h3 className="text-white font-heading font-semibold text-base mb-2 line-clamp-2 drop-shadow-lg">
                          {item.judul}
                        </h3>
                        <div className="flex items-center gap-2 text-cream-200 text-sm">
                          <HiCalendar className="flex-shrink-0" />
                          <span>{formatDate(item.tanggal)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Info (Visible by default on mobile) */}
                    <div className="p-4 lg:hidden">
                      <h3 className="font-heading font-semibold text-primary-800 mb-1 line-clamp-2">
                        {item.judul}
                      </h3>
                      <p className="text-sm text-primary-600 flex items-center gap-1">
                        <HiCalendar className="text-xs" />
                        {formatDate(item.tanggal)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">📷</span>
                </div>
                <h3 className="text-2xl font-heading font-semibold text-primary-800 mb-2">
                  Belum Ada Galeri
                </h3>
                <p className="text-primary-600">
                  Galeri untuk kategori ini sedang dalam proses
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Modal Detail */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* Image */}
              <div className="relative bg-black">
                <img
                  src={selectedImage.gambar}
                  alt={selectedImage.judul}
                  className="w-full max-h-[65vh] object-contain"
                />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-800 hover:bg-white transition-all duration-300 shadow-lg group z-20"
                >
                  <HiX className="text-2xl group-hover:scale-110 transition-transform" />
                </button>

                {/* Navigation Buttons */}
                {filteredGaleri.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateImage('prev');
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-800 hover:bg-white transition-all duration-300 shadow-lg group"
                    >
                      <HiChevronLeft className="text-2xl group-hover:scale-110 transition-transform" />
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateImage('next');
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-800 hover:bg-white transition-all duration-300 shadow-lg group"
                    >
                      <HiChevronRight className="text-2xl group-hover:scale-110 transition-transform" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  {filteredGaleri.findIndex(item => item.id === selectedImage.id) + 1} / {filteredGaleri.length}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <span className="bg-gradient-to-r from-forest-100 to-forest-50 text-forest-700 text-sm px-4 py-2 rounded-full font-semibold border border-forest-200">
                    📁 {selectedImage.kategori}
                  </span>
                  <div className="flex items-center gap-2 text-primary-600 text-sm bg-cream-50 px-4 py-2 rounded-full">
                    <HiCalendar className="text-primary-500" />
                    <span className="font-medium">{formatDate(selectedImage.tanggal)}</span>
                  </div>
                </div>

                <h2 className="text-3xl font-heading font-bold text-primary-800 mb-4 leading-tight">
                  {selectedImage.judul}
                </h2>

                <p className="text-primary-700 leading-relaxed text-lg">
                  {selectedImage.deskripsi}
                </p>

                {/* Navigation Hint */}
                {filteredGaleri.length > 1 && (
                  <div className="mt-6 pt-6 border-t border-cream-200">
                    <p className="text-sm text-primary-500 text-center">
                      💡 Gunakan tombol panah kiri/kanan pada keyboard atau tombol navigasi untuk melihat foto lainnya
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GaleriPage;
