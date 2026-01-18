import { motion } from 'framer-motion';
import SectionTitle from '../components/UI/SectionTitle';
import { pemerintahan } from '../data/desaData';

const PemerintahanPage = () => {
  const { kepalaDesa, perangkatDesa, bpd } = pemerintahan;

  // Function to get initials from name
  const getInitials = (name) => {
    const names = name.split(' ');
    if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  };

  // Function to get color based on index
  const getAvatarColor = (index) => {
    const colors = [
      'from-blue-500 to-blue-700',
      'from-green-500 to-green-700',
      'from-purple-500 to-purple-700',
      'from-pink-500 to-pink-700',
      'from-indigo-500 to-indigo-700',
      'from-teal-500 to-teal-700',
      'from-orange-500 to-orange-700',
      'from-red-500 to-red-700',
    ];
    return colors[index % colors.length];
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
              Pemerintahan Desa
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto">
              Struktur organisasi pemerintahan Desa Sukadana yang siap melayani masyarakat
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kepala Desa */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Kepala Desa"
            subtitle="Pemimpin Desa Sukadana periode 2020-2026"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-cream-50 to-cream-100 rounded-3xl p-8 md:p-12 shadow-card">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* Photo */}
                <div className="md:col-span-1">
                  <div className="relative">
                    {/* Foto Kepala Desa */}
                    <img
                      src={kepalaDesa.foto}
                      alt={kepalaDesa.nama}
                      className="w-full aspect-square object-cover rounded-2xl shadow-lg"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23b8895a" width="300" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="18" text-anchor="middle" x="150" y="150" dy=".3em"%3EKepala Desa%3C/text%3E%3C/svg%3E';
                      }}
                    />
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-forest-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg whitespace-nowrap">
                      Kepala Desa
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="md:col-span-2">
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-800 mb-2">
                    {kepalaDesa.nama}
                  </h2>
                  <p className="text-lg text-primary-600 mb-6">
                    Periode {kepalaDesa.periodeMulai} - {kepalaDesa.periodeSelesai}
                  </p>
                  <p className="text-primary-700 leading-relaxed mb-6">
                    {kepalaDesa.biodata}
                  </p>
                  {kepalaDesa.kontak && (
                    <div className="flex items-center gap-2 text-forest-600">
                      <span className="font-semibold">Kontak:</span>
                      <span>{kepalaDesa.kontak}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Perangkat Desa */}
      <section className="py-20 bg-gradient-to-br from-cream-100 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Perangkat Desa"
            subtitle="Tim yang mendukung pelayanan dan administrasi desa"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {perangkatDesa.map((perangkat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 group text-center hover:scale-105"
              >
                {/* Avatar with Initials */}
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${getAvatarColor(index)} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:rotate-6`}>
                    <span className="text-3xl font-bold text-white">
                      {getInitials(perangkat.nama)}
                    </span>
                  </div>
                  {/* Decorative badge */}
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-forest-500 rounded-full flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-heading font-semibold text-lg text-primary-800 mb-2 group-hover:text-forest-700 transition-colors">
                  {perangkat.nama}
                </h3>
                <div className="inline-block bg-forest-100 text-forest-700 px-4 py-1.5 rounded-full text-sm font-medium mb-2">
                  {perangkat.jabatan}
                </div>
                {perangkat.nip && (
                  <p className="text-xs text-primary-500 mt-2">
                    NIP: {perangkat.nip}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BPD */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Badan Permusyawaratan Desa (BPD)"
            subtitle="Lembaga yang menjalankan fungsi pemerintahan desa"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {bpd.map((anggota, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-forest-50 to-forest-100/50 rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 text-center group hover:scale-105"
              >
                {/* Avatar with Initials */}
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className={`w-full h-full rounded-xl bg-gradient-to-br ${getAvatarColor(index + 3)} flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300`}>
                    <span className="text-2xl font-bold text-white">
                      {getInitials(anggota.nama)}
                    </span>
                  </div>
                  {/* Star badge for leadership positions */}
                  {(anggota.jabatan.includes('Ketua') || anggota.jabatan.includes('Sekretaris') || anggota.jabatan.includes('Bendahara')) && (
                    <div className="absolute -top-1 -right-1 w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center shadow-md">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <h3 className="font-heading font-semibold text-base text-primary-800 mb-1.5 group-hover:text-forest-700 transition-colors">
                  {anggota.nama}
                </h3>
                <div className="inline-block bg-forest-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {anggota.jabatan}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-primary-900 to-forest-900 relative overflow-hidden">
        {/* Batik Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm0 10L10 30l20 20 20-20-20-20z' fill='%23ffffff' fill-opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-amber-400/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-amber-400/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-amber-400/5 rounded-lg rotate-45"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            title="Struktur Organisasi"
            subtitle="Bagan struktur organisasi pemerintahan Desa Sukadana"
            light
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Ornamental Border */}
            <div className="absolute inset-0 rounded-3xl border-4 border-amber-400/30 -m-2"></div>
            <div className="absolute inset-0 rounded-3xl border-2 border-amber-300/20 m-2"></div>
            
            <div className="bg-gradient-to-br from-cream-50/95 to-amber-50/95 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Corner Ornaments */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l-4 border-t-4 border-amber-600/30 rounded-tl-3xl"></div>
              <div className="absolute top-0 right-0 w-20 h-20 border-r-4 border-t-4 border-amber-600/30 rounded-tr-3xl"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 border-l-4 border-b-4 border-amber-600/30 rounded-bl-3xl"></div>
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r-4 border-b-4 border-amber-600/30 rounded-br-3xl"></div>

              {/* Struktur Organisasi Modern dengan Budaya */}
              <div className="space-y-8 relative z-10">
              {/* Kepala Desa - Level 1 */}
              <div className="flex justify-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl p-6 shadow-xl max-w-xs w-full"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/30 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">{getInitials(kepalaDesa.nama)}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white/90 mb-1">KEPALA DESA</h3>
                    <p className="text-base font-bold text-white">{kepalaDesa.nama}</p>
                  </div>
                </motion.div>
              </div>

              {/* Connector Line */}
              <div className="flex justify-center">
                <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-white/20"></div>
              </div>

              {/* Sekretaris Desa - Level 2 */}
              <div className="flex justify-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-5 shadow-lg max-w-xs w-full"
                >
                  <div className="text-center">
                    <div className="w-14 h-14 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-xl font-bold text-white">{getInitials(perangkatDesa[0].nama)}</span>
                    </div>
                    <h3 className="text-xs font-bold text-white/90 mb-1">SEKRETARIS DESA</h3>
                    <p className="text-sm font-bold text-white">{perangkatDesa[0].nama}</p>
                  </div>
                </motion.div>
              </div>

              {/* Connector Line */}
              <div className="flex justify-center">
                <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-white/20"></div>
              </div>

              {/* Perangkat Desa - Level 3 */}
              <div className="relative">
                {/* Horizontal Line */}
                <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-white/20"></div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8">
                  {/* Kasi Pemerintahan */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                  >
                    <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                    <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-4 shadow-md">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[5].nama)}</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white/90 mb-1">Kasi Pemerintahan</h3>
                        <p className="text-xs font-bold text-white">{perangkatDesa[5].nama}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Kasi Kesejahteraan */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 }}
                    className="relative"
                  >
                    <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-4 shadow-md">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[6].nama)}</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white/90 mb-1">Kasi Kesejahteraan</h3>
                        <p className="text-xs font-bold text-white">{perangkatDesa[6].nama}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Kasi Pelayanan */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="relative"
                  >
                    <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                    <div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-xl p-4 shadow-md">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[4].nama)}</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white/90 mb-1">Kasi Pelayanan</h3>
                        <p className="text-xs font-bold text-white">{perangkatDesa[4].nama}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Kaur TU dan Umum */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 }}
                    className="relative"
                  >
                    <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                    <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl p-4 shadow-md">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[1].nama)}</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white/90 mb-1">Kaur TU & Umum</h3>
                        <p className="text-xs font-bold text-white">{perangkatDesa[1].nama}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Kaur Keuangan */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="relative"
                  >
                    <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                    <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl p-4 shadow-md">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[3].nama)}</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white/90 mb-1">Kaur Keuangan</h3>
                        <p className="text-xs font-bold text-white">{perangkatDesa[3].nama}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Kaur Perencanaan */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45 }}
                    className="relative"
                  >
                    <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                    <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl p-4 shadow-md">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[2].nama)}</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white/90 mb-1">Kaur Perencanaan</h3>
                        <p className="text-xs font-bold text-white">{perangkatDesa[2].nama}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Staf Pelaksana */}
              <div className="flex justify-center pt-4">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="relative"
                >
                  <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-white/20 -translate-x-1/2 -translate-y-8"></div>
                  <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-xl p-4 shadow-md max-w-xs">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-lg font-bold text-white">{getInitials(perangkatDesa[7].nama)}</span>
                      </div>
                      <h3 className="text-xs font-semibold text-white/90 mb-1">Staf Pelaksana</h3>
                      <p className="text-xs font-bold text-white">{perangkatDesa[7].nama}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Kepala Wilayah - Level 4 */}
              <div className="pt-8">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-bold text-cream-200">Kepala Wilayah</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Kp. Ambarayah */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.55 }}
                    className="bg-gradient-to-br from-red-500 to-red-700 rounded-xl p-4 shadow-md"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-lg font-bold text-white">IM</span>
                      </div>
                      <h3 className="text-xs font-semibold text-white/90 mb-1">Kp. Ambarayah</h3>
                      <p className="text-sm font-bold text-white">Imin</p>
                    </div>
                  </motion.div>

                  {/* Kp. Cikijing */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl p-4 shadow-md"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-lg font-bold text-white">DA</span>
                      </div>
                      <h3 className="text-xs font-semibold text-white/90 mb-1">Kp. Cikijing</h3>
                      <p className="text-sm font-bold text-white">Dani Asyauri</p>
                    </div>
                  </motion.div>

                  {/* Kp. Cimanglid */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.65 }}
                    className="bg-gradient-to-br from-violet-500 to-violet-700 rounded-xl p-4 shadow-md"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/30 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-lg font-bold text-white">DA</span>
                      </div>
                      <h3 className="text-xs font-semibold text-white/90 mb-1">Kp. Cimanglid</h3>
                      <p className="text-sm font-bold text-white">Dea Asgara</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PemerintahanPage;
