import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiLocationMarker } from 'react-icons/hi';
import Button from '../UI/Button';
import FloatingElements from '../UI/FloatingElements';
import { desaInfo } from '../../data/desaData';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      {/* Foto Beranda Desa Sukadana */}
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        <img
          src="/images/hero/fotoberanda.jpg"
          alt="Beranda Desa Sukadana"
          className="w-full h-full object-cover opacity-20"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        {/* Batik Overlay Layer */}
        <div className="absolute inset-0 bg-batik-megamendung opacity-15"></div>
        <div className="absolute inset-0 bg-batik-kawung opacity-10 batik-animate"></div>
        
        {/* Animated Gradient Overlay dengan opacity yang disesuaikan */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/85 via-primary-900/75 to-forest-900/65 animate-gradient"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-primary-900/40"></div>
      </motion.div>
      
      {/* Ornamen Sudut Kiri Atas */}
      <div className="absolute top-24 left-8 hidden lg:block z-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" className="ornament-glow">
            <circle cx="40" cy="40" r="35" fill="none" stroke="#f5e8d3" strokeWidth="0.5" opacity="0.3"/>
            <circle cx="40" cy="40" r="25" fill="none" stroke="#b8895a" strokeWidth="0.5" opacity="0.4"/>
            <circle cx="40" cy="40" r="15" fill="none" stroke="#567d52" strokeWidth="0.5" opacity="0.5"/>
          </svg>
        </motion.div>
      </div>
      
      {/* Ornamen Sudut Kanan Bawah */}
      <div className="absolute bottom-24 right-8 hidden lg:block z-20">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60" className="ornament-glow">
            <path d="M30 5 L50 30 L30 55 L10 30 Z" fill="none" stroke="#f5e8d3" strokeWidth="0.5" opacity="0.3"/>
            <path d="M30 15 L40 30 L30 45 L20 30 Z" fill="#b8895a" opacity="0.1"/>
          </svg>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <FloatingElements count={8} color="forest" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-forest-500/20 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <HiLocationMarker className="text-cream-300" />
              </motion.div>
              <span className="text-cream-200 text-sm font-medium">
                {desaInfo.kecamatan}, {desaInfo.kabupaten}
              </span>
            </motion.div>

            {/* Title with Gradient Animation */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 leading-tight"
            >
              Selamat Datang di
              <motion.span 
                className="block bg-gradient-to-r from-cream-200 via-cream-300 to-cream-200 bg-clip-text text-transparent animate-gradient"
                initial={{ backgroundPosition: '0% 50%' }}
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                Desa {desaInfo.nama}
              </motion.span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-cream-200 font-medium mb-4 italic"
            >
              "{desaInfo.tagline}"
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-cream-100/80 text-lg mb-8 leading-relaxed max-w-xl"
            >
              {desaInfo.deskripsiSingkat}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/profil">
                <Button
                  variant="cream"
                  size="lg"
                  icon={<HiArrowRight />}
                  iconPosition="right"
                >
                  Jelajahi Desa
                </Button>
              </Link>
              <Link to="/wisata">
                <Button variant="outline-white" size="lg">
                  Wisata Religi
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <h3 className="text-white font-heading font-semibold text-xl mb-6">
                Sekilas Desa {desaInfo.nama}
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <p className="text-3xl font-bold text-cream-200 mb-1">
                    {desaInfo.statistik.jumlahPenduduk}
                  </p>
                  <p className="text-cream-300 text-sm">Jiwa</p>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <p className="text-3xl font-bold text-cream-200 mb-1">
                    {desaInfo.statistik.jumlahKK}
                  </p>
                  <p className="text-cream-300 text-sm">Kepala Keluarga</p>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <p className="text-3xl font-bold text-cream-200 mb-1">
                    {desaInfo.statistik.luasWilayah}
                  </p>
                  <p className="text-cream-300 text-sm">Hektar</p>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <p className="text-3xl font-bold text-cream-200 mb-1">
                    {desaInfo.statistik.jumlahDusun}
                  </p>
                  <p className="text-cream-300 text-sm">Dusun</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-cream-300 text-sm">Scroll ke bawah</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-cream-300/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 bg-cream-300 rounded-full mt-2"
            ></motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
