import { motion } from 'framer-motion';
import { 
  HiPhone, 
  HiMail, 
  HiLocationMarker, 
  HiClock,
} from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import SectionTitle from '../components/UI/SectionTitle';
import Button from '../components/UI/Button';
import { desaInfo } from '../data/desaData';

const KontakPage = () => {
  const handleWhatsAppClick = () => {
    // [GANTI: Sesuaikan nomor WhatsApp di desaData.js]
    const phoneNumber = desaInfo.kontak.whatsapp;
    const message = encodeURIComponent('Halo, saya ingin bertanya tentang Desa Sukadana.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleEmailClick = () => {
    const subject = encodeURIComponent('Pertanyaan tentang Desa Sukadana');
    const body = encodeURIComponent('Halo,\n\nSaya ingin bertanya tentang...\n\nTerima kasih.');
    window.location.href = `mailto:${desaInfo.kontak.email}?subject=${subject}&body=${body}`;
  };

  const handleMapsClick = () => {
    window.open(desaInfo.kontak.googleMapsLink, '_blank');
  };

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
              Hubungi Kami
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto">
              Ada pertanyaan atau butuh bantuan? Jangan ragu untuk menghubungi kami
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-32 relative z-20 mb-16">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-card text-center"
            >
              <div className="w-14 h-14 bg-forest-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <HiPhone className="text-2xl text-forest-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-800 mb-2">
                Telepon
              </h3>
              <a
                href={`tel:${desaInfo.kontak.telepon}`}
                className="text-primary-600 hover:text-forest-600 transition-colors duration-300"
              >
                {desaInfo.kontak.telepon}
              </a>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-card text-center"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <HiMail className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-800 mb-2">
                Email
              </h3>
              <a
                href={`mailto:${desaInfo.kontak.email}`}
                className="text-primary-600 hover:text-forest-600 transition-colors duration-300 break-all"
              >
                {desaInfo.kontak.email}
              </a>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-card text-center"
            >
              <div className="w-14 h-14 bg-forest-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <HiLocationMarker className="text-2xl text-forest-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-800 mb-2">
                Alamat
              </h3>
              <p className="text-primary-600 text-sm">
                {desaInfo.kontak.alamat}
              </p>
            </motion.div>

            {/* Working Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-card text-center"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <HiClock className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-800 mb-2">
                Jam Operasional
              </h3>
              <p className="text-primary-600 text-sm">
                Senin - Kamis: {desaInfo.jamOperasional.senin}
              </p>
              <p className="text-primary-600 text-sm">
                Jumat: {desaInfo.jamOperasional.jumat}
              </p>
            </motion.div>
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle
                title="Kirim Pesan"
                subtitle="Isi formulir di bawah ini untuk menghubungi kami"
                centered={false}
              />

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nama */}
                <div>
                  <label htmlFor="nama" className="block text-sm font-medium text-primary-700 mb-2">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                    <input
                      type="text"
                      idMethods */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle
                title="Hubungi Kami"
                subtitle="Pilih salah satu cara untuk menghubungi kami"
                centered={false}
              />

              <div className="space-y-6">
                {/* WhatsApp Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <FaWhatsapp className="text-3xl text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-primary-800">
                        WhatsApp
                      </h3>
                      <p className="text-primary-600">Chat langsung dengan kami</p>
                    </div>
                  </div>
                  <p className="text-primary-700 mb-6 leading-relaxed">
                    Hubungi kami melalui WhatsApp untuk respon yang lebih cepat. 
                    Kami siap membantu Anda dengan berbagai informasi dan layanan desa.
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={handleWhatsAppClick}
                    icon={<FaWhatsapp className="text-xl" />}
                  >
                    Chat via WhatsApp
                  </Button>
                </motion.div>

                {/* Email Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <HiMail className="text-3xl text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-primary-800">
                        Email
                      </h3>
                      <p className="text-primary-600">Kirim email resmi</p>
                    </div>
                  </div>
                  <p className="text-primary-700 mb-4 leading-relaxed">
                    Untuk keperluan formal atau dokumen resmi, silakan hubungi kami melalui email.
                  </p>
                  <p className="text-sm text-primary-600 mb-6 font-medium">
                    {desaInfo.kontak.email}
                  </p>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={handleEmailClick}
                    icon={<HiMail className="text-xl" />}
                  >
                    Kirim Email
                  </Button>
                </motion.div>

                {/* Phone Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="bg-gradient-to-br from-forest-50 to-forest-100/50 rounded-2xl p-8 shadow-soft"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-forest-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <HiPhone className="text-3xl text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-primary-800">
                        Telepon
                      </h3>
                      <p className="text-primary-600">Hubungi kantor desa</p>
                    </div>
                  </div>
                  <p className="text-primary-700 mb-4">
                    Telepon kantor desa pada jam operasional untuk informasi lebih lanjut.
                  </p>
                  <a
                    href={`tel:${desaInfo.kontak.telepon}`}
                    className="text-2xl font-bold text-forest-600 hover:text-forest-700 transition-colors duration-300"
                  >
                    {desaInfo.kontak.telepon}
                  </a>
                </motion.div>
              </divlowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Desa Sukadana"
                ></iframe>
              </div>

              {/* Office Hours */}
              <div className="mt-6 bg-white rounded-2xl p-6 shadow-soft">
                <h3 className="font-heading font-semibold text-lg text-primary-800 mb-4">
                  Jam Operasional
                </h3>
                <div className="space-y-2 text-sm">
                  {Object.entries(desaInfo.jamOperasional).map(([hari, jam]) => (
                    <div key={hari} className="flex justify-between items-center">
                <iframe
                  src={desaInfo.kontak.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Desa Sukadana"
                ></iframe>
              </div>

              {/* Button Buka Maps */}
              <Button
                variant="primary"
                size="lg"
                className="w-full mt-6"
                onClick={handleMapsClick}
                icon={<HiLocationMarker className="text-xl" />}
              >
                Buka di Google Maps
              </Button
};

export default KontakPage;
