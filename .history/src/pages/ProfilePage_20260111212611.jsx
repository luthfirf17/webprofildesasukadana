import { motion } from 'framer-motion';
import { HiUsers, HiChartBar, HiCheckCircle } from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import StatCard from '../components/UI/StatCard';
import ChartCard, { BarChart, PieChart } from '../components/UI/ChartCard';
import { desaInfo } from '../data/desaData';

const ProfilePage = () => {
  return (
    <div className="min-h-screen">
      {/* Header/Hero - Modern Design */}
      <section className="bg-gradient-to-br from-forest-800 via-forest-900 to-primary-900 pt-32 pb-20 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 w-96 h-96 bg-forest-400 rounded-full blur-3xl"
          ></motion.div>
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"
          ></motion.div>
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cream-300 rounded-full blur-3xl"
          ></motion.div>
        </div>

        {/* Decorative Pattern */}
        <div className="absolute inset-0 bg-batik-parang opacity-5"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-cream-200 to-cream-400 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                <span className="text-5xl">🏛️</span>
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cream-100 via-white to-cream-200">
              Profil Desa {desaInfo.nama}
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-cream-200 max-w-3xl mx-auto mb-8"
            >
              {desaInfo.kecamatan}, {desaInfo.kabupaten}, {desaInfo.provinsi}
            </motion.p>
            
            {/* Breadcrumb Style */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-2 text-cream-300 text-sm"
            >
              <span className="hover:text-white transition-colors cursor-pointer">Beranda</span>
              <span>•</span>
              <span className="text-white font-semibold">Profil Desa</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics - Modern Glassmorphism */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 relative overflow-hidden group"
          >
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-forest-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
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

      {/* Data Kependudukan & Statistik */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Data Kependudukan"
            subtitle="Statistik dan demografi masyarakat Desa Sukadana"
          />

          {/* Gender & Keluarga Miskin */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <ChartCard title="Komposisi Penduduk" subtitle="Berdasarkan jenis kelamin">
              <PieChart
                size={240}
                data={[
                  { label: "Laki-laki", value: parseInt(desaInfo.statistik.pendudukLakiLaki) },
                  { label: "Perempuan", value: parseInt(desaInfo.statistik.pendudukPerempuan) },
                ]}
              />
            </ChartCard>

            <ChartCard title="Status Keluarga" subtitle="Klasifikasi kepala keluarga">
              <PieChart
                size={240}
                data={[
                  { label: "Keluarga Mampu", value: parseInt(desaInfo.statistik.jumlahKK) - parseInt(desaInfo.statistik.keluargaMiskin) },
                  { label: "Keluarga Miskin", value: parseInt(desaInfo.statistik.keluargaMiskin) },
                ]}
              />
            </ChartCard>
          </div>

          {/* Tingkat Pendidikan */}
          <ChartCard 
            title="Tingkat Pendidikan" 
            subtitle="Distribusi penduduk berdasarkan ijazah terakhir"
            className="mb-8"
          >
            <BarChart
              color="primary"
              data={[
                { label: "Tamat SD", value: desaInfo.kependudukan.pendidikan.tamatSD },
                { label: "Tamat SMP", value: desaInfo.kependudukan.pendidikan.tamatSMP },
                { label: "Tamat SMA", value: desaInfo.kependudukan.pendidikan.tamatSMA },
                { label: "Diploma III", value: desaInfo.kependudukan.pendidikan.diplomaIII },
                { label: "Sarjana (S1)", value: desaInfo.kependudukan.pendidikan.sarjanaS1 },
                { label: "Magister (S2)", value: desaInfo.kependudukan.pendidikan.magisterS2 },
              ]}
            />
          </ChartCard>

          {/* Mata Pencaharian */}
          <ChartCard 
            title="Mata Pencaharian" 
            subtitle="Pekerjaan utama penduduk Desa Sukadana"
            className="mb-8"
          >
            <BarChart
              color="forest"
              data={[
                { label: "Buruh Tani", value: desaInfo.kependudukan.mataPencaharian.buruhTani },
                { label: "Pedagang", value: desaInfo.kependudukan.mataPencaharian.pedagang },
                { label: "Karyawan Swasta", value: desaInfo.kependudukan.mataPencaharian.karyawanSwasta },
                { label: "Petani", value: desaInfo.kependudukan.mataPencaharian.petani },
                { label: "Mahasiswa", value: desaInfo.kependudukan.mataPencaharian.mahasiswa },
                { label: "PNS Guru", value: desaInfo.kependudukan.mataPencaharian.pnsGuru },
                { label: "Wiraswasta", value: desaInfo.kependudukan.mataPencaharian.wiraswastaPengrajin },
                { label: "Ustadz", value: desaInfo.kependudukan.mataPencaharian.ustadz },
              ]}
            />
          </ChartCard>

          {/* Kelompok Umur - Table Style */}
          <ChartCard 
            title="Distribusi Kelompok Umur" 
            subtitle="Piramida penduduk berdasarkan usia"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-primary-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-primary-900">Kelompok Umur</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-primary-900">Laki-laki</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-primary-900">Perempuan</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-primary-900">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {desaInfo.kependudukan.kelompokUmur.map((item, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                      className="border-b border-cream-200 hover:bg-cream-50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-primary-700">{item.kelompok}</td>
                      <td className="px-4 py-3 text-sm text-right text-primary-600">{item.lakiLaki}</td>
                      <td className="px-4 py-3 text-sm text-right text-primary-600">{item.perempuan}</td>
                      <td className="px-4 py-3 text-sm text-right font-semibold text-primary-900">{item.total}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>
        </div>
      </section>

      {/* Penggunaan Lahan */}
      <section className="py-20 bg-cream-50 bg-batik-kawung relative overflow-hidden">
        <div className="absolute top-10 right-10 kujang-ornament opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            title="Penggunaan Lahan"
            subtitle={`Total luas wilayah: ${desaInfo.statistik.luasWilayah} Ha`}
          />

          <div className="grid lg:grid-cols-2 gap-8">
            <ChartCard>
              <PieChart
                size={280}
                data={[
                  { label: "Perumahan", value: parseFloat(desaInfo.penggunaanLahan.perumahan) },
                  { label: "Sawah", value: parseFloat(desaInfo.penggunaanLahan.sawah) },
                  { label: "Perkebunan", value: parseFloat(desaInfo.penggunaanLahan.perkebunan) },
                  { label: "Tanah Pemerintahan", value: parseFloat(desaInfo.penggunaanLahan.tanahPemerintahan) },
                ]}
              />
            </ChartCard>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                { label: "Perumahan", value: desaInfo.penggunaanLahan.perumahan, icon: "🏘️", color: "primary" },
                { label: "Sawah", value: desaInfo.penggunaanLahan.sawah, icon: "🌾", color: "forest" },
                { label: "Perkebunan", value: desaInfo.penggunaanLahan.perkebunan, icon: "🌳", color: "cream" },
                { label: "Tanah Pemerintahan", value: desaInfo.penggunaanLahan.tanahPemerintahan, icon: "🏛️", color: "primary" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-soft flex items-center gap-4"
                >
                  <div className="text-4xl">{item.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary-800 mb-1">{item.label}</h4>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary-900">{item.value}</span>
                      <span className="text-sm text-primary-600">Hektar</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Batas Wilayah */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Batas Wilayah"
            subtitle="Desa-desa yang berbatasan dengan Desa Sukadana"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="grid grid-cols-3 gap-4">
              {/* Top */}
              <div className="col-start-2">
                <div className="bg-forest-100 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-2">⬆️</div>
                  <div className="text-xs text-primary-600 mb-1">Utara</div>
                  <div className="font-semibold text-primary-900">{desaInfo.batasWilayah.utara}</div>
                </div>
              </div>

              {/* Middle Row */}
              <div>
                <div className="bg-forest-100 rounded-xl p-4 text-center h-full flex flex-col justify-center">
                  <div className="text-2xl mb-2">⬅️</div>
                  <div className="text-xs text-primary-600 mb-1">Barat</div>
                  <div className="font-semibold text-primary-900">{desaInfo.batasWilayah.barat}</div>
                </div>
              </div>
              
              <div>
                <div className="bg-primary-100 rounded-xl p-6 text-center border-2 border-primary-300">
                  <div className="text-3xl mb-2">🏛️</div>
                  <div className="font-bold text-primary-900 text-lg">Desa Sukadana</div>
                </div>
              </div>
              
              <div>
                <div className="bg-forest-100 rounded-xl p-4 text-center h-full flex flex-col justify-center">
                  <div className="text-2xl mb-2">➡️</div>
                  <div className="text-xs text-primary-600 mb-1">Timur</div>
                  <div className="font-semibold text-primary-900">{desaInfo.batasWilayah.timur}</div>
                </div>
              </div>

              {/* Bottom */}
              <div className="col-start-2">
                <div className="bg-forest-100 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-2">⬇️</div>
                  <div className="text-xs text-primary-600 mb-1">Selatan</div>
                  <div className="font-semibold text-primary-900">{desaInfo.batasWilayah.selatan}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sarana Prasarana */}
      <section className="py-20 bg-gradient-to-br from-cream-100 to-white bg-batik-megamendung relative overflow-hidden">
        <div className="absolute bottom-10 left-10 text-9xl opacity-5 wayang-animation">🎭</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            title="Sarana & Prasarana"
            subtitle="Fasilitas publik yang tersedia di Desa Sukadana"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Pendidikan */}
            <ChartCard title="Pendidikan" subtitle="Fasilitas pendidikan">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-cream-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🏫</span>
                    <span className="font-medium text-primary-700">SD / MI</span>
                  </div>
                  <span className="text-2xl font-bold text-primary-900">{desaInfo.saranaPrasarana.pendidikan.sdMI}</span>
                </div>
              </div>
            </ChartCard>

            {/* Kesehatan */}
            <ChartCard title="Kesehatan" subtitle="Fasilitas kesehatan">
              <div className="space-y-3">
                {[
                  { label: "Polindes", value: desaInfo.saranaPrasarana.kesehatan.polindes, icon: "🏥" },
                  { label: "Posyandu", value: desaInfo.saranaPrasarana.kesehatan.posyandu, icon: "👶" },
                  { label: "Bidan", value: desaInfo.saranaPrasarana.kesehatan.bidan, icon: "👩‍⚕️" },
                  { label: "Kader Kesehatan", value: desaInfo.saranaPrasarana.kesehatan.kaderKesehatan, icon: "🩺" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-lg font-bold text-primary-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Peribadahan */}
            <ChartCard title="Peribadahan" subtitle="Tempat ibadah">
              <div className="space-y-3">
                {[
                  { label: "Pondok Pesantren", value: desaInfo.saranaPrasarana.peribadahan.pondokPesantren, icon: "🕌" },
                  { label: "Masjid Jami", value: desaInfo.saranaPrasarana.peribadahan.masjidJami, icon: "🕋" },
                  { label: "Mushola", value: desaInfo.saranaPrasarana.peribadahan.mushola, icon: "🛐" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-lg font-bold text-primary-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Kelembagaan */}
            <ChartCard title="Kelembagaan" subtitle="Organisasi desa">
              <div className="space-y-3">
                {[
                  { label: "BPD", value: desaInfo.saranaPrasarana.kelembagaan.bpd, icon: "👥" },
                  { label: "LPM", value: desaInfo.saranaPrasarana.kelembagaan.lpm, icon: "🤝" },
                  { label: "TP PKK", value: desaInfo.saranaPrasarana.kelembagaan.tpPKK, icon: "👩" },
                  { label: "Karang Taruna", value: desaInfo.saranaPrasarana.kelembagaan.karangTaruna, icon: "🎯" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-lg font-bold text-primary-900">{item.value} Orang</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Ekonomi */}
            <ChartCard title="Ekonomi Rakyat" subtitle="Usaha masyarakat">
              <div className="space-y-3">
                {[
                  { label: "Warung", value: desaInfo.ekonomi.usaha.warung, icon: "🏪" },
                  { label: "Huller Gabah", value: desaInfo.ekonomi.usaha.hullerGabah, icon: "🌾" },
                  { label: "Pengolahan Kayu", value: desaInfo.ekonomi.usaha.pengolahanKayu, icon: "🪵" },
                  { label: "Jasa Bengkel", value: desaInfo.ekonomi.usaha.jasaBengkel, icon: "🔧" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-lg font-bold text-primary-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Perumahan */}
            <ChartCard title="Perumahan" subtitle="Klasifikasi bangunan">
              <PieChart
                size={200}
                data={[
                  { label: "Permanen", value: desaInfo.ekonomi.perumahan.permanen },
                  { label: "Semi Permanen", value: desaInfo.ekonomi.perumahan.semiPermanen },
                  { label: "Lainnya", value: desaInfo.ekonomi.perumahan.lainnya },
                ]}
              />
            </ChartCard>
          </div>
        </div>
      </section>

      {/* Tentang Desa */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Visi & Misi"
            subtitle="Arah dan tujuan pembangunan Desa Sukadana"
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Visi - Modern Interactive Design */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-forest-50 via-forest-100/50 to-forest-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-forest-200 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-forest-200/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-gradient-to-br from-forest-600 to-forest-700 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <HiChartBar className="text-white text-2xl" />
                </motion.div>
                <h3 className="text-2xl font-heading font-bold text-primary-800">
                  Visi
                </h3>
              </div>
              <p className="text-primary-700 leading-relaxed text-lg relative z-10">
                {desaInfo.visi}
              </p>
            </motion.div>

            {/* Misi - Modern Interactive Design */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-primary-50 via-primary-100/50 to-cream-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-primary-200 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <HiCheckCircle className="text-white text-2xl" />
                </motion.div>
                <h3 className="text-2xl font-heading font-bold text-primary-800">
                  Misi
                </h3>
              </div>
              <ul className="space-y-3 relative z-10">
                {desaInfo.misi.map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.span 
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5 shadow-md"
                    >
                      {index + 1}
                    </motion.span>
                    <span className="text-primary-700 leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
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
