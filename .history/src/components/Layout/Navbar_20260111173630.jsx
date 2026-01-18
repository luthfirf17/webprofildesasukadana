import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { desaInfo } from '../../data/desaData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Profil', path: '/profil' },
    { name: 'Pemerintahan', path: '/pemerintahan' },
    { name: 'UMKM', path: '/umkm' },
    { name: 'Wisata', path: '/wisata' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'Kontak', path: '/kontak' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-soft border-b border-cream-200'
          : 'bg-transparent'
      }`}
    >
      {/* Ornamen Tradisional Sunda - Atas */}
      {scrolled && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-batik-kawung overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-forest-600 via-primary-500 to-forest-600"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            style={{ width: '50%' }}
          />
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group relative">
            {/* Ornamen Kiri Logo */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 hidden lg:block">
              <svg width="24" height="24" viewBox="0 0 24 24" className="ornament-glow">
                <circle cx="12" cy="12" r="8" fill="none" stroke="#b8895a" strokeWidth="1" opacity="0.3"/>
                <circle cx="12" cy="12" r="4" fill="#b8895a" opacity="0.2"/>
              </svg>
            </div>
            
            {/* Logo Kabupaten Tasikmalaya */}
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-16 h-16 flex items-center justify-center relative"
            >
              {/* Background Ornamen */}
              <div className="absolute inset-0 bg-batik-kawung opacity-10 rounded-full"></div>
              <img
                src="/images/logo/logokabupatentasik.svg"
                alt="Logo Kabupaten Tasikmalaya"
                className="w-full h-full object-contain relative z-10"
              />
            </motion.div>
            
            {/* Ornamen Kanan Logo */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 hidden lg:block">
              <svg width="24" height="24" viewBox="0 0 24 24" className="ornament-glow">
                <circle cx="12" cy="12" r="8" fill="none" stroke="#567d52" strokeWidth="1" opacity="0.3"/>
                <circle cx="12" cy="12" r="4" fill="#567d52" opacity="0.2"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-heading font-bold text-lg ${scrolled ? 'text-primary-800' : 'text-white'} transition-colors duration-300`}>
                Desa {desaInfo.nama}
              </h1>
              <p className={`text-xs ${scrolled ? 'text-primary-600' : 'text-cream-200'} transition-colors duration-300`}>
                {desaInfo.kecamatan}, {desaInfo.kabupaten}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={link.path}
                  className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'bg-forest-600 text-white shadow-soft'
                      : scrolled
                      ? 'text-primary-700 hover:text-forest-600 hover:bg-forest-50'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-forest-600 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              scrolled
                ? 'text-primary-800 hover:bg-primary-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden"
          >
            <div className="bg-white/95 backdrop-blur-md shadow-card mx-4 mb-4 rounded-2xl overflow-hidden">
              <div className="px-4 py-2 space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                        location.pathname === link.path
                          ? 'bg-forest-600 text-white shadow-soft'
                          : 'text-primary-700 hover:text-forest-600 hover:bg-forest-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
