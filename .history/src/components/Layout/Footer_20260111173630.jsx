import { Link } from 'react-router-dom';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaYoutube, 
  FaTwitter,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock
} from 'react-icons/fa';
import { desaInfo } from '../../data/desaData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Profil Desa', path: '/profil' },
    { name: 'Pemerintahan', path: '/pemerintahan' },
    { name: 'UMKM', path: '/umkm' },
    { name: 'Wisata Religi', path: '/wisata' },
    { name: 'Galeri', path: '/galeri' },
  ];

  const layananLinks = [
    { name: 'Surat Keterangan', path: '/kontak' },
    { name: 'Pengaduan Masyarakat', path: '/kontak' },
    { name: 'Informasi Publik', path: '/profil' },
    { name: 'Hubungi Kami', path: '/kontak' },
  ];

  return (
    <footer className="bg-gradient-to-br from-primary-900 via-primary-800 to-forest-900 text-cream-100 relative overflow-hidden">
      {/* Batik Background Pattern */}
      <div className="absolute inset-0 bg-batik-megamendung opacity-20 batik-animate"></div>
      <div className="absolute inset-0 bg-batik-kawung opacity-10"></div>
      
      {/* Ornamen Atas Footer */}
      <div className="relative h-2 bg-gradient-to-r from-primary-500 via-cream-300 to-forest-500">
        <div className="absolute inset-0 bg-parang opacity-30"></div>
      </div>
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              {/* Logo Kabupaten Tasikmalaya */}
              <div className="w-20 h-20 flex items-center justify-center">
                <img
                  src="/images/logo/logokabupatentasik.svg"
                  alt="Logo Kabupaten Tasikmalaya"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">
                  Desa {desaInfo.nama}
                </h3>
                <p className="text-sm text-cream-300">
                  {desaInfo.kecamatan}, {desaInfo.kabupaten}
                </p>
              </div>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed mb-6">
              {desaInfo.deskripsiSingkat}
            </p>
            {/* Social Media */}
            <div className="flex space-x-3">
              {desaInfo.sosialMedia.facebook && (
                <a
                  href={desaInfo.sosialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-forest-600 transition-colors duration-300"
                >
                  <FaFacebookF className="text-cream-100" />
                </a>
              )}
              {desaInfo.sosialMedia.instagram && (
                <a
                  href={desaInfo.sosialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-forest-600 transition-colors duration-300"
                >
                  <FaInstagram className="text-cream-100" />
                </a>
              )}
              {desaInfo.sosialMedia.youtube && (
                <a
                  href={desaInfo.sosialMedia.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-forest-600 transition-colors duration-300"
                >
                  <FaYoutube className="text-cream-100" />
                </a>
              )}
              {desaInfo.sosialMedia.twitter && (
                <a
                  href={desaInfo.sosialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-forest-600 transition-colors duration-300"
                >
                  <FaTwitter className="text-cream-100" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-white mb-6">
              Navigasi
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-white mb-6">
              Layanan
            </h4>
            <ul className="space-y-3">
              {layananLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-cream-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-white mb-6">
              Kontak
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-forest-400 mt-1 flex-shrink-0" />
                <span className="text-cream-300 text-sm">
                  {desaInfo.kontak.alamat}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-forest-400 flex-shrink-0" />
                <span className="text-cream-300 text-sm">
                  {desaInfo.kontak.telepon}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-forest-400 flex-shrink-0" />
                <span className="text-cream-300 text-sm">
                  {desaInfo.kontak.email}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaClock className="text-forest-400 flex-shrink-0" />
                <span className="text-cream-300 text-sm">
                  Senin - Jumat: 08:00 - 16:00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-cream-400 text-sm text-center md:text-left">
              © {currentYear} Desa {desaInfo.nama}. Hak Cipta Dilindungi.
            </p>
            <p className="text-cream-400 text-sm">
              {/* [GANTI: Ganti dengan nama pembuat atau hapus jika tidak diperlukan] */}
              Dikembangkan oleh Tim KKN 68 Sukadana
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
