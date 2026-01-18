import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HiPhone, 
  HiMail, 
  HiLocationMarker,
  HiArrowRight 
} from 'react-icons/hi';
import Button from '../UI/Button';
import { desaInfo } from '../../data/desaData';

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary-700 via-primary-800 to-forest-800 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-forest-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              Ada Pertanyaan atau{' '}
              <span className="text-cream-300">Butuh Informasi?</span>
            </h2>
            <p className="text-cream-200/80 text-lg mb-8 leading-relaxed">
              Jangan ragu untuk menghubungi kami. Tim kami siap membantu Anda 
              dengan berbagai informasi dan layanan yang Anda butuhkan.
            </p>

            <Link to="/kontak">
              <Button
                variant="cream"
                size="lg"
                icon={<HiArrowRight />}
                iconPosition="right"
              >
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>

          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Phone */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-colors duration-300">
              <div className="w-14 h-14 bg-forest-500/30 rounded-xl flex items-center justify-center">
                <HiPhone className="text-2xl text-cream-200" />
              </div>
              <div>
                <p className="text-cream-300 text-sm mb-1">Telepon</p>
                <p className="text-white font-semibold text-lg">
                  {desaInfo.kontak.telepon}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 flex items-center gap-4 hover:bg-white/15 transition-colors duration-300">
              <div className="w-14 h-14 bg-forest-500/30 rounded-xl flex items-center justify-center">
                <HiMail className="text-2xl text-cream-200" />
              </div>
              <div>
                <p className="text-cream-300 text-sm mb-1">Email</p>
                <p className="text-white font-semibold text-lg">
                  {desaInfo.kontak.email}
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 flex items-start gap-4 hover:bg-white/15 transition-colors duration-300">
              <div className="w-14 h-14 bg-forest-500/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <HiLocationMarker className="text-2xl text-cream-200" />
              </div>
              <div>
                <p className="text-cream-300 text-sm mb-1">Alamat</p>
                <p className="text-white font-semibold">
                  {desaInfo.kontak.alamat}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
