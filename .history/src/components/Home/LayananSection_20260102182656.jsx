import { motion } from 'framer-motion';
import { 
  HiDocumentText, 
  HiBriefcase, 
  HiHeart, 
  HiIdentification 
} from 'react-icons/hi';
import SectionTitle from '../UI/SectionTitle';
import { layananData } from '../../data/desaData';

const iconMap = {
  'document': HiDocumentText,
  'briefcase': HiBriefcase,
  'heart': HiHeart,
  'id-card': HiIdentification,
};

const LayananSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-cream-100 via-cream-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Layanan Desa"
          subtitle="Berbagai layanan administrasi yang tersedia di Kantor Desa Sukadana"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {layananData.map((layanan, index) => {
            const IconComponent = iconMap[layanan.icon] || HiDocumentText;
            
            return (
              <motion.div
                key={layanan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-forest-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-forest-500 transition-colors duration-300">
                  <IconComponent className="text-2xl text-forest-600 group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-lg text-primary-800 mb-2">
                  {layanan.nama}
                </h3>

                {/* Description */}
                <p className="text-primary-600 text-sm mb-4">
                  {layanan.deskripsi}
                </p>

                {/* Info */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-primary-500">
                    <span>Waktu Proses:</span>
                    <span className="font-medium text-forest-600">{layanan.waktuProses}</span>
                  </div>
                  <div className="flex justify-between text-primary-500">
                    <span>Biaya:</span>
                    <span className="font-medium text-forest-600">{layanan.biaya}</span>
                  </div>
                </div>

                {/* Requirements Toggle */}
                <details className="mt-4 group/details">
                  <summary className="text-sm text-forest-600 cursor-pointer hover:text-forest-700 font-medium">
                    Lihat Persyaratan
                  </summary>
                  <ul className="mt-2 space-y-1 text-xs text-primary-600">
                    {layanan.persyaratan.map((syarat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-forest-500 mt-0.5">•</span>
                        <span>{syarat}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LayananSection;
