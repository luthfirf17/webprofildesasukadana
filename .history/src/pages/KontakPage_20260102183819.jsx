import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HiPhone, 
  HiMail, 
  HiLocationMarker, 
  HiClock,
  HiUser,
  HiChatAlt
} from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import Button from '../components/UI/Button';
import { desaInfo } from '../data/desaData';

const KontakPage = () => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telepon: '',
    subjek: '',
    pesan: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulasi pengiriman form
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        nama: '',
        email: '',
        telepon: '',
        subjek: '',
        pesan: '',
      });
      
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    }, 1500);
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
                      id="nama"
                      name="nama"
                      value={formData.nama}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>
                </div>

                {/* Email & Telepon */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="email@contoh.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="telepon" className="block text-sm font-medium text-primary-700 mb-2">
                      Telepon
                    </label>
                    <div className="relative">
                      <HiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                      <input
                        type="tel"
                        id="telepon"
                        name="telepon"
                        value={formData.telepon}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="08123456789"
                      />
                    </div>
                  </div>
                </div>

                {/* Subjek */}
                <div>
                  <label htmlFor="subjek" className="block text-sm font-medium text-primary-700 mb-2">
                    Subjek
                  </label>
                  <input
                    type="text"
                    id="subjek"
                    name="subjek"
                    value={formData.subjek}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                    placeholder="Perihal pesan Anda"
                  />
                </div>

                {/* Pesan */}
                <div>
                  <label htmlFor="pesan" className="block text-sm font-medium text-primary-700 mb-2">
                    Pesan
                  </label>
                  <div className="relative">
                    <HiChatAlt className="absolute left-4 top-4 text-primary-400" />
                    <textarea
                      id="pesan"
                      name="pesan"
                      value={formData.pesan}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full pl-12 pr-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent resize-none"
                      placeholder="Tulis pesan Anda di sini..."
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>

                {/* Success Message */}
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-center"
                  >
                    ✓ Pesan Anda berhasil dikirim! Kami akan menghubungi Anda segera.
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle
                title="Lokasi Kami"
                subtitle="Temukan lokasi Kantor Desa Sukadana"
                centered={false}
              />

              <div className="rounded-2xl overflow-hidden shadow-card h-[500px]">
                {/* [GANTI: Embed Google Maps dengan koordinat desa Anda] */}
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

              {/* Office Hours */}
              <div className="mt-6 bg-white rounded-2xl p-6 shadow-soft">
                <h3 className="font-heading font-semibold text-lg text-primary-800 mb-4">
                  Jam Operasional
                </h3>
                <div className="space-y-2 text-sm">
                  {Object.entries(desaInfo.jamOperasional).map(([hari, jam]) => (
                    <div key={hari} className="flex justify-between items-center">
                      <span className="text-primary-600 capitalize">{hari}</span>
                      <span className="text-primary-800 font-medium">{jam}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default KontakPage;
