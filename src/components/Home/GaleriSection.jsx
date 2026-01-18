import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiCalendar } from 'react-icons/hi';
import SectionTitle from '../UI/SectionTitle';
import Button from '../UI/Button';
import { galeriData } from '../../data/desaData';

const GaleriSection = () => {
  // Ambil 6 foto terbaru untuk preview
  const previewGaleri = galeriData.slice(0, 6);

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Galeri Kegiatan"
          subtitle="Dokumentasi berbagai kegiatan dan momen penting di Desa Sukadana"
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {previewGaleri.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              {/* [GANTI: Gambar galeri - letakkan di /public/images/galeri/] */}
              <img
                src={item.gambar}
                alt={item.judul}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 ? 'h-64 md:h-full' : 'h-48 md:h-56'
                }`}
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23567d52" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="18" text-anchor="middle" x="200" y="150" dy=".3em"%3EFoto Kegiatan%3C/text%3E%3C/svg%3E';
                }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-forest-500 text-white text-xs px-2 py-1 rounded mb-2">
                  {item.kategori}
                </span>
                <h4 className="text-white font-semibold text-sm md:text-base mb-1 line-clamp-2">
                  {item.judul}
                </h4>
                <div className="flex items-center gap-1 text-cream-200 text-xs">
                  <HiCalendar />
                  <span>{formatDate(item.tanggal)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/galeri">
            <Button
              variant="primary"
              icon={<HiArrowRight />}
              iconPosition="right"
            >
              Lihat Semua Galeri
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GaleriSection;
