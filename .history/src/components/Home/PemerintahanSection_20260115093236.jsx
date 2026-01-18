import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import SectionTitle from '../UI/SectionTitle';
import Button from '../UI/Button';
import { pemerintahan } from '../../data/desaData';

const PemerintahanSection = () => {
  const { kepalaDesa, perangkatDesa } = pemerintahan;
  
  // Ambil beberapa perangkat desa untuk preview
  const previewPerangkat = perangkatDesa.slice(0, 4);

  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Function to get color based on index
  const getAvatarColor = (index) => {
    const colors = [
      'from-blue-500 to-blue-600',
      'from-green-500 to-green-600',
      'from-purple-500 to-purple-600',
      'from-orange-500 to-orange-600',
      'from-pink-500 to-pink-600',
      'from-teal-500 to-teal-600',
    ];
    return colors[index % colors.length];
  };

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-forest-800 via-forest-900 to-primary-900 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-forest-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Pemerintahan Desa"
          subtitle="Struktur pemerintahan Desa Sukadana yang siap melayani masyarakat"
          light
        />

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Kepala Desa - Larger Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center">
              {/* Photo */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                {/* [GANTI: Foto Kepala Desa - letakkan di /public/images/pemerintahan/kepala-desa.jpg] */}
                <img
                  src={kepalaDesa.foto}
                  alt={kepalaDesa.nama}
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23b8895a" width="200" height="200"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="16" text-anchor="middle" x="100" y="100" dy=".3em"%3EFoto Kades%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-forest-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Kepala Desa
                </div>
              </div>

              {/* Info */}
              <h3 className="font-heading font-bold text-2xl text-white mb-2">
                {kepalaDesa.nama}
              </h3>
              <p className="text-cream-300 text-sm mb-4">
                Periode {kepalaDesa.periodeMulai} - {kepalaDesa.periodeSelesai}
              </p>
              <p className="text-cream-200/80 text-sm leading-relaxed">
                {kepalaDesa.biodata}
              </p>
            </div>
          </motion.div>

          {/* Perangkat Desa Grid */}
          <div className="lg:col-span-3">
            <div className="grid sm:grid-cols-2 gap-4">
              {previewPerangkat.map((perangkat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-colors duration-300"
                >
                  {/* [GANTI: Foto Perangkat Desa] */}
                  <img
                    src={perangkat.foto}
                    alt={perangkat.nama}
                    className="w-16 h-16 object-cover rounded-xl shadow"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23567d52" width="100" height="100"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="14" text-anchor="middle" x="50" y="50" dy=".3em"%3EFoto%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      {perangkat.nama}
                    </h4>
                    <p className="text-cream-300 text-sm">
                      {perangkat.jabatan}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-6"
            >
              <Link to="/pemerintahan">
                <Button
                  variant="outline-white"
                  icon={<HiArrowRight />}
                  iconPosition="right"
                >
                  Lihat Selengkapnya
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PemerintahanSection;
