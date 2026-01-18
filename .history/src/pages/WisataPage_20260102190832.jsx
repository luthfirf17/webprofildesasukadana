import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiLocationMarker, HiClock, HiTicket } from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import { wisataData, kategoriWisata } from '../data/desaData';

const WisataPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedWisata, setSelectedWisata] = useState(null);

  // Filter wisata
  const filteredWisata = wisataData.filter(wisata => 
    selectedCategory === 'Semua' || wisata.kategori === selectedCategory
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-forest-800 via-forest-900 to-primary-900 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Wisata Religi Desa Sukadana
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto">
              Jelajahi destinasi wisata religi yang penuh berkah dan kedamaian
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {kategoriWisata.map((kategori) => (
                <button
                  key={kategori}
                  onClick={() => setSelectedCategory(kategori)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    selectedCategory === kategori
                      ? 'bg-forest-600 text-white shadow-card'
                      : 'bg-cream-100 text-primary-700 hover:bg-cream-200'
                  }`}
                >
                  {kategori}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wisata Grid */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWisata.map((wisata, index) => (
              <motion.div
                key={wisata.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                onClick={() => setSelectedWisata(wisata)}
                className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 cursor-pointer group"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  {/* [GANTI: Gambar wisata] */}
                  <img
                    src={wisata.gambar[0]}
                    alt={wisata.nama}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23567d52" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="18" text-anchor="middle" x="200" y="150" dy=".3em"%3EWisata Religi%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-forest-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {wisata.kategori}
                    </span>
                  </div>

                  {wisata.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        ⭐ Unggulan
                      </span>
                    </div>
                  )}

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-heading font-bold text-xl mb-1">
                      {wisata.nama}
                    </h3>
                    <div className="flex items-center gap-2 text-cream-200 text-sm">
                      <HiLocationMarker />
                      <span>{wisata.lokasi}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-primary-700 leading-relaxed mb-4 line-clamp-3">
                    {wisata.deskripsi}
                  </p>

                  {/* Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-primary-600">
                      <HiClock className="text-forest-600" />
                      <span>{wisata.jamBuka}</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary-600">
                      <HiTicket className="text-forest-600" />
                      <span>{wisata.tiketMasuk}</span>
                    </div>
                  </div>

                  {/* Fasilitas */}
                  <div className="mt-4 pt-4 border-t border-cream-200">
                    <p className="text-xs text-primary-500 mb-2">Fasilitas:</p>
                    <div className="flex flex-wrap gap-2">
                      {wisata.fasilitas.map((fasilitas, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-forest-50 text-forest-700 px-2 py-1 rounded"
                        >
                          {fasilitas}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Detail Wisata */}
      {selectedWisata && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedWisata(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Image Gallery */}
            <div className="relative h-96">
              <img
                src={selectedWisata.gambar[0]}
                alt={selectedWisata.nama}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <button
                onClick={() => setSelectedWisata(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
              >
                ✕
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-forest-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-3 inline-block">
                  {selectedWisata.kategori}
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
                  {selectedWisata.nama}
                </h2>
                <div className="flex items-center gap-2 text-cream-200">
                  <HiLocationMarker />
                  <span>{selectedWisata.lokasi}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xl font-heading font-semibold text-primary-800 mb-3">
                  Deskripsi
                </h3>
                <p className="text-primary-700 leading-relaxed">
                  {selectedWisata.deskripsi}
                </p>
              </div>

              {/* Info Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-cream-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <HiClock className="text-forest-600 text-xl" />
                    <span className="font-semibold text-primary-800">Jam Buka</span>
                  </div>
                  <p className="text-primary-700">{selectedWisata.jamBuka}</p>
                </div>
                <div className="bg-cream-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <HiTicket className="text-forest-600 text-xl" />
                    <span className="font-semibold text-primary-800">Tiket Masuk</span>
                  </div>
                  <p className="text-primary-700">{selectedWisata.tiketMasuk}</p>
                </div>
              </div>

              {/* Fasilitas */}
              <div>
                <h3 className="text-xl font-heading font-semibold text-primary-800 mb-3">
                  Fasilitas
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedWisata.fasilitas.map((fasilitas, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 bg-forest-50 text-forest-700 px-4 py-2 rounded-lg"
                    >
                      <span className="text-forest-600">✓</span>
                      <span className="text-sm">{fasilitas}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Kunjungi Wisata Religi Kami
            </h2>
            <p className="text-cream-200 text-lg mb-8">
              Nikmati kedamaian dan keberkahan dari berbagai destinasi wisata religi 
              di Desa Sukadana. Jangan lupa untuk menjaga kebersihan dan kesucian tempat.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WisataPage;
