import { motion } from 'framer-motion';
import { HiUsers, HiChartBar, HiCheckCircle } from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import StatCard from '../components/UI/StatCard';
import { desaInfo } from '../data/desaData';

const ProfilePage = () => {
  return (
    <div className="min-h-screen">
      {/* Header/Hero */}
      <section className="bg-gradient-to-br from-forest-800 via-forest-900 to-primary-900 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-forest-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Profil Desa {desaInfo.nama}
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto">
              {desaInfo.kecamatan}, {desaInfo.kabupaten}, {desaInfo.provinsi}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-elevated p-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard
                value={desaInfo.statistik.jumlahPenduduk}
                label="Jiwa"
                icon="👥"
              />
              <StatCard
                value={desaInfo.statistik.jumlahKK}
                label="Kepala Keluarga"
                icon="🏠"
              />
              <StatCard
                value={desaInfo.statistik.luasWilayah}
                label="Hektar"
                icon="🗺️"
              />
              <StatCard
                value={desaInfo.statistik.jumlahDusun}
                label="Dusun"
                icon="🏘️"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tentang Desa */}
      <section className="py-20 bg-cream-50 bg-batik-megamendung relative overflow-hidden">
        {/* Ornamen Kujang */}
        <div className="absolute top-20 right-10 kujang-ornament opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Foto Tampak Depan Kantor Desa */}
              <img
                src="/images/profil/fotodepandesa.jpg"
                alt="Tampak Depan Kantor Desa Sukadana"
                className="w-full h-[500px] object-cover rounded-2xl shadow-card"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="500"%3E%3Crect fill="%23b8895a" width="600" height="500"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="20" text-anchor="middle" x="300" y="250" dy=".3em"%3EFoto Desa%3C/text%3E%3C/svg%3E';
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle
                title="Tentang Desa Sukadana"
                subtitle=""
                centered={false}
              />
              <div className="prose prose-lg max-w-none">
                {desaInfo.deskripsiLengkap.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-primary-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-20 bg-white bg-batik-parang relative overflow-hidden">
        {/* Elemen Wayang */}
        <div className="absolute top-10 left-10 text-9xl opacity-5 wayang-animation">🎭</div>
        <div className="absolute bottom-10 right-10 text-9xl opacity-5 wayang-animation" style={{ animationDelay: '1s' }}>🎭</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            title="Visi & Misi"
            subtitle="Arah dan tujuan pembangunan Desa Sukadana"
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Visi */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-forest-50 to-forest-100/50 rounded-2xl p-8 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-forest-600 rounded-xl flex items-center justify-center">
                  <HiChartBar className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-primary-800">
                  Visi
                </h3>
              </div>
              <p className="text-primary-700 leading-relaxed text-lg">
                {desaInfo.visi}
              </p>
            </motion.div>

            {/* Misi */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-2xl p-8 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                  <HiCheckCircle className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-primary-800">
                  Misi
                </h3>
              </div>
              <ul className="space-y-3">
                {desaInfo.misi.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-primary-700 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wilayah Administrasi */}
      <section className="py-20 bg-gradient-to-br from-cream-100 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Wilayah Administrasi"
            subtitle="Pembagian wilayah desa berdasarkan dusun/kampung"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {desaInfo.dusun.map((dusun, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🏘️</span>
                </div>
                <h4 className="font-heading font-semibold text-lg text-primary-800 mb-2">
                  {dusun.nama}
                </h4>
                <p className="text-sm text-primary-600 mb-4">
                  Ketua: {dusun.ketua}
                </p>
                <div className="flex gap-4 text-sm text-primary-500">
                  <div>
                    <span className="font-semibold text-forest-600">{dusun.jumlahRT}</span> RT
                  </div>
                  <div>
                    <span className="font-semibold text-forest-600">{dusun.jumlahRW}</span> RW
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Peta Lokasi */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Lokasi Desa"
            subtitle="Temukan lokasi Kantor Desa Sukadana"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-card"
          >
            {/* [GANTI: Embed Google Maps dengan koordinat desa Anda] */}
            <iframe
              src={desaInfo.kontak.googleMapsEmbed}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Desa Sukadana"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
