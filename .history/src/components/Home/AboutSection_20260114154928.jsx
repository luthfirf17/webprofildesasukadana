import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import SectionTitle from '../UI/SectionTitle';
import { desaInfo } from '../../data/desaData';

const AboutSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-cream-50 bg-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title - Centered */}
        <SectionTitle
          title="Tentang Desa Kami"
          subtitle=""
          centered={true}
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main Image */}
            {/* Foto Beranda Desa Sukadana */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/images/hero/fotoberanda.jpg"
                alt="Beranda Desa Sukadana"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%23b8895a" width="600" height="500"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="20" text-anchor="middle" x="300" y="250" dy=".3em"%3EFoto Desa Sukadana%3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"></div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-forest-500/20 rounded-2xl -z-0"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary-500/20 rounded-2xl -z-0"></div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 -right-4 lg:right-8 bg-white rounded-xl shadow-card p-6 z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-forest-100 rounded-xl flex items-center justify-center">
                  <span className="text-forest-600 text-2xl">🏡</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary-800">
                    {desaInfo.statistik.jumlahDusun}
                  </p>
                  <p className="text-primary-600 text-sm">Dusun/Kampung</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle
              title="Tentang Desa Kami"
              subtitle=""
              centered={true}
            />

            <div className="space-y-4 text-primary-700 leading-relaxed">
              <p>
                {desaInfo.deskripsiLengkap.split('\n\n')[0]}
              </p>
              <p>
                {desaInfo.deskripsiLengkap.split('\n\n')[1]}
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center">
                  <span className="text-forest-600">🌾</span>
                </div>
                <span className="text-primary-700 font-medium">Pertanian</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center">
                  <span className="text-forest-600">🕌</span>
                </div>
                <span className="text-primary-700 font-medium">Wisata Religi</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-primary-600">🥘</span>
                </div>
                <span className="text-primary-700 font-semibold">Kerupuk Kulit</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center">
                  <span className="text-forest-600">🤝</span>
                </div>
                <span className="text-primary-700 font-medium">Gotong Royong</span>
              </div>
            </div>

            {/* Kerupuk Kulit Highlight */}
            <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-forest-50 rounded-xl border border-primary-200">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl">⭐</span>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-800 mb-1">
                    Sentra Kerupuk Kulit Priangan Timur
                  </h4>
                  <p className="text-sm text-primary-700 leading-relaxed">
                    Desa Sukadana dikenal sebagai sentra produksi kerupuk kulit terbesar di wilayah Tasikmalaya Utara dengan produk yang telah menembus pasar ekspor hingga Malaysia dan Brunei Darussalam.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link
              to="/profil"
              className="inline-flex items-center gap-2 mt-8 text-forest-600 font-semibold hover:text-forest-700 transition-colors duration-300 group"
            >
              Selengkapnya tentang desa kami
              <HiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
