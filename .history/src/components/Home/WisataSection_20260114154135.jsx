import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiLocationMarker, HiClock, HiTicket } from 'react-icons/hi';
import { FaMosque, FaMapMarkerAlt } from 'react-icons/fa';
import SectionTitle from '../UI/SectionTitle';
import Button from '../UI/Button';
import { wisataData } from '../../data/desaData';

const WisataSection = () => {
  const wisata = wisataData[0]; // Geger Beas - satu-satunya wisata

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-cream-50 via-white to-cream-100 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Wisata Religi Sukadana"
          subtitle="Kunjungi situs religi bersejarah yang menjadi kebanggaan Desa Sukadana"
        />

        {/* Featured Wisata Card */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <img
                src={wisata.gambar[0]}
                alt={wisata.nama}
                className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%23567d52" width="800" height="600"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="32" text-anchor="middle" x="400" y="300" dy=".3em"%3EGeger Beas%3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Badge Overlay */}
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center gap-2 bg-forest-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-xl border border-forest-500/30">
                  <FaMosque className="text-base" />
                  {wisata.kategori}
                </span>
              </div>
              
              {/* Image Counter */}
              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-primary-800 shadow-lg">
                {wisata.gambar.length} Foto
              </div>
            </div>
            
            {/* Thumbnail Preview */}
            <div className="grid grid-cols-4 gap-3 mt-4">
              {wisata.gambar.slice(0, 4).map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="relative rounded-xl overflow-hidden shadow-md cursor-pointer group/thumb"
                >
                  <img
                    src={img}
                    alt={`${wisata.nama} ${idx + 1}`}
                    className="w-full h-20 object-cover group-hover/thumb:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/20 transition-colors duration-300"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Title */}
            <div>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-primary-800 mb-4">
                {wisata.nama}
              </h3>
              <div className="flex items-center gap-2 text-forest-600">
                <HiLocationMarker className="text-xl" />
                <span className="text-lg font-medium">{wisata.lokasi}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-primary-700 text-lg leading-relaxed">
              {wisata.deskripsi}
            </p>

            {/* Quick Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-forest-50 to-white rounded-2xl p-5 border border-forest-200/50 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-forest-600 rounded-xl flex items-center justify-center">
                    <HiClock className="text-xl text-white" />
                  </div>
                  <span className="text-sm text-forest-600 font-semibold">Jam Buka</span>
                </div>
                <p className="text-primary-800 font-bold text-base ml-13">{wisata.jamBuka}</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-5 border border-yellow-200/50 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center">
                    <HiTicket className="text-xl text-white" />
                  </div>
                  <span className="text-sm text-yellow-700 font-semibold">Tiket Masuk</span>
                </div>
                <p className="text-primary-800 font-bold text-base ml-13">{wisata.tiketMasuk}</p>
              </motion.div>
            </div>

            {/* Fasilitas */}
            <div>
              <h4 className="text-lg font-heading font-semibold text-primary-800 mb-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-forest-600 rounded-full"></div>
                Fasilitas
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {wisata.fasilitas.map((fasilitas, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                    whileHover={{ scale: 1.1 }}
                    className="inline-flex items-center gap-2 bg-forest-50 text-forest-700 px-4 py-2 rounded-xl text-sm font-semibold border border-forest-200 hover:bg-forest-100 hover:shadow-md transition-all duration-300 cursor-default"
                  >
                    <span className="text-forest-600">✓</span>
                    {fasilitas}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/wisata" className="flex-1 min-w-[200px]">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-forest-600 to-forest-700 text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Lihat Detail Lengkap
                  <HiArrowRight className="text-xl group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </Link>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 min-w-[200px] bg-white text-forest-700 px-8 py-4 rounded-xl font-semibold text-base border-2 border-forest-300 hover:bg-forest-50 hover:border-forest-500 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaMapMarkerAlt className="text-lg" />
                Lihat Lokasi
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Stats/Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-forest-700 via-forest-800 to-primary-900 rounded-3xl p-8 md:p-10 shadow-2xl"
        >
          <div className="grid sm:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">✨</div>
              <div className="text-2xl md:text-3xl font-bold mb-1">Situs Bersejarah</div>
              <div className="text-cream-200 text-sm md:text-base">Warisan Spiritual Leluhur</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">🕌</div>
              <div className="text-2xl md:text-3xl font-bold mb-1">Wisata Religi</div>
              <div className="text-cream-200 text-sm md:text-base">Tempat Ziarah & Berdoa</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">🌄</div>
              <div className="text-2xl md:text-3xl font-bold mb-1">Bukit Kembar</div>
              <div className="text-cream-200 text-sm md:text-base">Pemandangan Alam Indah</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WisataSection;
