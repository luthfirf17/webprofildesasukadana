import { motion } from 'framer-motion';
import { HiUsers, HiChartBar, HiCheckCircle, HiTrendingUp, HiGlobeAlt, HiCurrencyDollar } from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import StatCard from '../components/UI/StatCard';
import ChartCard, { BarChart, PieChart } from '../components/UI/ChartCard';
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
            className="bg-white rounded-3xl shadow-elevated p-4 sm:p-6"
          >
            {/* Label Data Terkini */}
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                <span>📊</span>
                <span>Data Terkini: {desaInfo.statistik.periodeData}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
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
            
            {/* Additional Info Cards */}
            <div className="grid md:grid-cols-3 gap-3 mt-4">
              <div className="bg-gradient-to-r from-primary-50 to-forest-50 rounded-xl p-3 border border-primary-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-primary-900">~1.736</div>
                    <div className="text-xs text-primary-600">Usia Produktif (20-49 th)</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 border border-green-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-xl">⚖️</span>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-900">50:50</div>
                    <div className="text-xs text-green-600">Rasio Gender Seimbang</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-3 border border-yellow-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🏭</span>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-yellow-900">4 Pabrik</div>
                    <div className="text-xs text-yellow-600">Sentra Kerupuk Kulit</div>
                  </div>
                </div>
              </div>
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
          <div className="grid lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
            <ChartCard title="Komposisi Penduduk" subtitle="Berdasarkan jenis kelamin">
              <PieChart
                size={240}
                data={[
                  { label: "Laki-laki", value: parseInt(desaInfo.statistik.pendudukLakiLaki) },
                  { label: "Perempuan", value: parseInt(desaInfo.statistik.pendudukPerempuan) },
                ]}
              />
              {/* Highlight Keseimbangan Gender */}
              <div className="mt-4 bg-forest-50 border border-forest-200 rounded-lg p-3 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-xl">⚖️</span>
                  <span className="text-xs font-semibold text-forest-700">Keseimbangan Sempurna</span>
                </div>
                <p className="text-xs text-forest-600">Rasio Gender 50:50 ({desaInfo.statistik.pendudukLakiLaki} L : {desaInfo.statistik.pendudukPerempuan} P)</p>
              </div>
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
            className="mb-6"
          >
            <BarChart
              color="primary"
              data={[
                { label: "SD/MI", value: desaInfo.kependudukan.pendidikan.tamatSD },
                { label: "SMP/MTs", value: desaInfo.kependudukan.pendidikan.tamatSMP },
                { label: "SMA/MA", value: desaInfo.kependudukan.pendidikan.tamatSMA },
                { label: "Tidak/Belum Sekolah", value: desaInfo.kependudukan.pendidikan.tidakSekolah },
                { label: "Diploma III", value: desaInfo.kependudukan.pendidikan.diplomaIII },
                { label: "Sarjana (S1)", value: desaInfo.kependudukan.pendidikan.sarjanaS1 },
                { label: "Magister (S2)", value: desaInfo.kependudukan.pendidikan.magisterS2 },
              ]}
            />
          </ChartCard>

          {/* Mata Pencaharian */}
          <ChartCard 
            title="Mata Pencaharian" 
            subtitle="5 pekerjaan utama penduduk (tidak termasuk kategori lainnya)"
            className="mb-6"
          >
            <BarChart
              color="forest"
              data={[
                { label: "Buruh Tani", value: desaInfo.kependudukan.mataPencaharian.buruhTani },
                { label: "Pedagang", value: desaInfo.kependudukan.mataPencaharian.pedagang },
                { label: "Karyawan Swasta", value: desaInfo.kependudukan.mataPencaharian.karyawanSwasta },
                { label: "Petani", value: desaInfo.kependudukan.mataPencaharian.petani },
                { label: "Wiraswasta", value: desaInfo.kependudukan.mataPencaharian.wiraswasta },
              ]}
            />
          </ChartCard>

          {/* Kelompok Umur - Table Style */}
          <ChartCard 
            title="Distribusi Kelompok Umur" 
            subtitle="Piramida penduduk berdasarkan usia"
          >
            <div className="w-full">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-primary-200">
                    <th className="px-1 sm:px-3 py-2 text-left text-xs sm:text-sm font-semibold text-primary-900">Kelompok Umur</th>
                    <th className="px-1 sm:px-2 py-2 text-right text-xs sm:text-sm font-semibold text-primary-900">L</th>
                    <th className="px-1 sm:px-2 py-2 text-right text-xs sm:text-sm font-semibold text-primary-900">P</th>
                    <th className="px-1 sm:px-3 py-2 text-right text-xs sm:text-sm font-semibold text-primary-900">Total</th>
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
                      <td className="px-1 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-primary-700">{item.kelompok}</td>
                      <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-xs sm:text-sm text-right text-primary-600">{item.lakiLaki}</td>
                      <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-xs sm:text-sm text-right text-primary-600">{item.perempuan}</td>
                      <td className="px-1 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-right font-semibold text-primary-900">{item.total}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>

          {/* Sumber Data Footer */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 bg-cream-50 border-l-4 border-forest-500 rounded-r-lg p-4"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">📋</span>
              <div className="flex-1">
                <h4 className="font-semibold text-sm text-primary-800 mb-1">Sumber Data</h4>
                <p className="text-xs text-primary-600 leading-relaxed">
                  Laporan Perkembangan Data Penduduk {desaInfo.statistik.periodeData}<br/>
                  Penanggung Jawab: {desaInfo.statistik.penanggungJawab}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Distribusi Penduduk Per Dusun */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Distribusi Penduduk Per Dusun"
            subtitle="Penyebaran penduduk di 3 dusun wilayah Desa Sukadana"
          />

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <ChartCard title="Komposisi Per Dusun" subtitle="Persentase penduduk">
              <PieChart
                size={260}
                data={[
                  { label: "Dusun Ambarayah", value: 1607 },
                  { label: "Dusun Cimanglid", value: 1551 },
                  { label: "Dusun Cikijing", value: 958 },
                ]}
              />
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-primary-50 rounded p-2">
                  <div className="font-bold text-primary-900">39%</div>
                  <div className="text-primary-600">Ambarayah</div>
                </div>
                <div className="bg-forest-50 rounded p-2">
                  <div className="font-bold text-forest-900">38%</div>
                  <div className="text-forest-600">Cimanglid</div>
                </div>
                <div className="bg-cream-100 rounded p-2">
                  <div className="font-bold text-primary-900">23%</div>
                  <div className="text-primary-600">Cikijing</div>
                </div>
              </div>
            </ChartCard>

            {/* Bar Chart Comparison */}
            <ChartCard title="Perbandingan Jumlah Penduduk" subtitle="Total jiwa per dusun">
              <BarChart
                color="forest"
                data={[
                  { label: "Ambarayah", value: 1607 },
                  { label: "Cimanglid", value: 1551 },
                  { label: "Cikijing", value: 958 },
                ]}
              />
              <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <span className="text-lg">⭐</span>
                  <div>
                    <div className="text-xs font-semibold text-yellow-800 mb-1">Dusun Terpadat</div>
                    <div className="text-xs text-yellow-700">Dusun Ambarayah dengan 1.607 jiwa (524 KK) merupakan sentra industri kerupuk kulit</div>
                  </div>
                </div>
              </div>
            </ChartCard>
          </div>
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

          <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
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
              className="space-y-3"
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
                  className="bg-white rounded-xl p-4 shadow-soft flex items-center gap-3"
                >
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-primary-800 mb-1">{item.label}</h4>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-primary-900">{item.value}</span>
                      <span className="text-xs text-primary-600">Ha</span>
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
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
              <div className="space-y-2">
                {[
                  { label: "Polindes", value: desaInfo.saranaPrasarana.kesehatan.polindes, icon: "🏥" },
                  { label: "Posyandu", value: desaInfo.saranaPrasarana.kesehatan.posyandu, icon: "👶" },
                  { label: "Bidan", value: desaInfo.saranaPrasarana.kesehatan.bidan, icon: "👩‍⚕️" },
                  { label: "Kader Kesehatan", value: desaInfo.saranaPrasarana.kesehatan.kaderKesehatan, icon: "🩺" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs sm:text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-base sm:text-lg font-bold text-primary-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Peribadahan */}
            <ChartCard title="Peribadahan" subtitle="Tempat ibadah">
              <div className="space-y-2">
                {[
                  { label: "Pondok Pesantren", value: desaInfo.saranaPrasarana.peribadahan.pondokPesantren, icon: "🕌" },
                  { label: "Masjid Jami", value: desaInfo.saranaPrasarana.peribadahan.masjidJami, icon: "🕋" },
                  { label: "Mushola", value: desaInfo.saranaPrasarana.peribadahan.mushola, icon: "🛐" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs sm:text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-base sm:text-lg font-bold text-primary-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Kelembagaan */}
            <ChartCard title="Kelembagaan" subtitle="Organisasi desa">
              <div className="space-y-2">
                {[
                  { label: "BPD", value: desaInfo.saranaPrasarana.kelembagaan.bpd, icon: "👥" },
                  { label: "LPM", value: desaInfo.saranaPrasarana.kelembagaan.lpm, icon: "🤝" },
                  { label: "TP PKK", value: desaInfo.saranaPrasarana.kelembagaan.tpPKK, icon: "👩" },
                  { label: "Karang Taruna", value: desaInfo.saranaPrasarana.kelembagaan.karangTaruna, icon: "🎯" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs sm:text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-base sm:text-lg font-bold text-primary-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Ekonomi */}
            <ChartCard title="Ekonomi Rakyat" subtitle="Usaha masyarakat">
              <div className="space-y-2">
                {[
                  { label: "Warung", value: desaInfo.ekonomi.usaha.warung, icon: "🏪" },
                  { label: "Huller Gabah", value: desaInfo.ekonomi.usaha.hullerGabah, icon: "🌾" },
                  { label: "Pengolahan Kayu", value: desaInfo.ekonomi.usaha.pengolahanKayu, icon: "🪵" },
                  { label: "Jasa Bengkel", value: desaInfo.ekonomi.usaha.jasaBengkel, icon: "🔧" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-cream-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-xs sm:text-sm font-medium text-primary-700">{item.label}</span>
                    </div>
                    <span className="text-base sm:text-lg font-bold text-primary-900">{item.value}</span>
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

      {/* Perekonomian Desa - Industri Kerupuk Kulit */}
      <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-forest-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <span>⭐</span>
              <span>Komoditas Unggulan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Perekonomian Desa Sukadana
            </h2>
            <p className="text-cream-200 text-lg max-w-3xl mx-auto">
              Sentra Kerupuk Kulit Priangan Timur
            </p>
          </motion.div>

          {/* Highlight Box - Deskripsi Industri */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 mb-12"
          >
            <div className="prose prose-lg max-w-none text-cream-100">
              {desaInfo.ekonomi?.industriKerupukKulit?.deskripsi.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-cream-100 leading-relaxed mb-4">
                  {paragraph.trim()}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <HiTrendingUp className="text-3xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {desaInfo.ekonomi?.industriKerupukKulit?.sejarah.lamaBeroperasi}
              </h3>
              <p className="text-cream-200">Industri Berkelanjutan</p>
              <p className="text-cream-300 text-sm mt-2">Sejak tahun {desaInfo.ekonomi?.industriKerupukKulit?.sejarah.tahunMulai}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">🏭</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {desaInfo.ekonomi?.industriKerupukKulit?.skalaUsaha.pabrikBesar}
              </h3>
              <p className="text-cream-200">Pabrik Besar</p>
              <p className="text-cream-300 text-sm mt-2">+ {desaInfo.ekonomi?.industriKerupukKulit?.skalaUsaha.industriRumahTangga} home industry</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">⚡</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {desaInfo.ekonomi?.industriKerupukKulit?.produksi.kapasitasHarian.split(' ')[0]}
              </h3>
              <p className="text-cream-200">Kg/Hari</p>
              <p className="text-cream-300 text-sm mt-2">Kapasitas Produksi</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <HiGlobeAlt className="text-3xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Ekspor</h3>
              <p className="text-cream-200">Internasional</p>
              <p className="text-cream-300 text-sm mt-2">Malaysia & Brunei</p>
            </motion.div>
          </div>

          {/* Detail Sections */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Jangkauan Pasar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl text-white">📍</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Jangkauan Pasar</h4>
                  <p className="text-cream-300 text-sm mb-3">{desaInfo.ekonomi?.industriKerupukKulit?.pemasaran.deskripsi}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-cream-300 text-sm font-semibold mb-1">Lokal:</p>
                  <p className="text-cream-100 text-sm">{desaInfo.ekonomi?.industriKerupukKulit?.pemasaran.lokal.join(', ')}</p>
                </div>
                <div>
                  <p className="text-cream-300 text-sm font-semibold mb-1">Nasional:</p>
                  <p className="text-cream-100 text-sm">{desaInfo.ekonomi?.industriKerupukKulit?.pemasaran.nasional.join(', ')}</p>
                </div>
                <div>
                  <p className="text-cream-300 text-sm font-semibold mb-1">Internasional:</p>
                  <p className="text-cream-100 text-sm">{desaInfo.ekonomi?.industriKerupukKulit?.pemasaran.internasional.join(', ')}</p>
                </div>
              </div>
            </motion.div>

            {/* Dampak Ekonomi */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <HiCurrencyDollar className="text-2xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Dampak Ekonomi</h4>
                  <p className="text-cream-300 text-sm">{desaInfo.ekonomi?.industriKerupukKulit?.dampakEkonomi.multiflierEffect}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-yellow-400">•</span>
                  <p className="text-cream-100">{desaInfo.ekonomi?.industriKerupukKulit?.dampakEkonomi.penyerapanTenagaKerja}</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-yellow-400">•</span>
                  <p className="text-cream-100">{desaInfo.ekonomi?.industriKerupukKulit?.dampakEkonomi.pemberdayaanPerempuan}</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-yellow-400">•</span>
                  <p className="text-cream-100">Perputaran uang: {desaInfo.ekonomi?.industriKerupukKulit?.dampakEkonomi.perputaranUang}</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-yellow-400">•</span>
                  <p className="text-cream-100">{desaInfo.ekonomi?.industriKerupukKulit?.dampakEkonomi.kemandirian}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Proses Produksi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl text-white">⚙️</span>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white mb-2">Proses Produksi</h4>
                <p className="text-cream-300 text-sm">{desaInfo.ekonomi?.industriKerupukKulit?.produksi.keuntunganTeknologi}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3">
              {desaInfo.ekonomi?.industriKerupukKulit?.produksi.prosesProduksi.map((proses, index) => (
                <div key={index} className="bg-white/5 rounded-lg p-3 text-center">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <p className="text-cream-100 text-sm">{proses}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tentang Desa */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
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

      {/* Mutasi Penduduk */}
      <section className="py-20 bg-gradient-to-br from-cream-50 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Mutasi Penduduk"
            subtitle={`Pergerakan penduduk periode ${desaInfo.mutasiPenduduk?.periode || 'Desember 2025'}`}
          />

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-soft p-6"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                {/* Lahir */}
                <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl text-white">👶</span>
                  </div>
                  <div className="text-3xl font-bold text-green-700 mb-1">{desaInfo.mutasiPenduduk?.lahir || 0}</div>
                  <div className="text-xs font-semibold text-green-600">Lahir</div>
                </div>

                {/* Meninggal */}
                <div className="text-center p-4 bg-red-50 rounded-xl border border-red-200">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl text-white">🕊️</span>
                  </div>
                  <div className="text-3xl font-bold text-red-700 mb-1">{desaInfo.mutasiPenduduk?.meninggal || 0}</div>
                  <div className="text-xs font-semibold text-red-600">Meninggal</div>
                </div>

                {/* Pindah */}
                <div className="text-center p-4 bg-orange-50 rounded-xl border border-orange-200">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl text-white">📤</span>
                  </div>
                  <div className="text-3xl font-bold text-orange-700 mb-1">{desaInfo.mutasiPenduduk?.pindah || 0}</div>
                  <div className="text-xs font-semibold text-orange-600">Pindah</div>
                </div>

                {/* Datang */}
                <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl text-white">📥</span>
                  </div>
                  <div className="text-3xl font-bold text-blue-700 mb-1">{desaInfo.mutasiPenduduk?.datang || 0}</div>
                  <div className="text-xs font-semibold text-blue-600">Datang</div>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-cream-50 rounded-lg p-4 text-center">
                <div className="text-sm text-primary-700">
                  <span className="font-semibold">Perubahan Bersih: </span>
                  <span className={`font-bold ${((desaInfo.mutasiPenduduk?.lahir || 0) + (desaInfo.mutasiPenduduk?.datang || 0) - (desaInfo.mutasiPenduduk?.meninggal || 0) - (desaInfo.mutasiPenduduk?.pindah || 0)) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {((desaInfo.mutasiPenduduk?.lahir || 0) + (desaInfo.mutasiPenduduk?.datang || 0) - (desaInfo.mutasiPenduduk?.meninggal || 0) - (desaInfo.mutasiPenduduk?.pindah || 0)) >= 0 ? '+' : ''}
                    {(desaInfo.mutasiPenduduk?.lahir || 0) + (desaInfo.mutasiPenduduk?.datang || 0) - (desaInfo.mutasiPenduduk?.meninggal || 0) - (desaInfo.mutasiPenduduk?.pindah || 0)} jiwa
                  </span>
                </div>
                {desaInfo.mutasiPenduduk?.keterangan && (
                  <p className="text-xs text-primary-600 mt-2 italic">{desaInfo.mutasiPenduduk.keterangan}</p>
                )}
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

          <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Visi */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-forest-50 to-forest-100/50 rounded-2xl p-6 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-4">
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
              className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-2xl p-6 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                  <HiCheckCircle className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-primary-800">
                  Misi
                </h3>
              </div>
              <ul className="space-y-2">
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
            subtitle="Pembagian wilayah desa berdasarkan dusun/kampung dengan data penduduk lengkap"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {desaInfo.dusun.map((dusun, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-xl p-5 shadow-soft hover:shadow-card transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🏘️</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-900">{dusun.jumlahPenduduk}</div>
                    <div className="text-xs text-primary-600">Jiwa</div>
                  </div>
                </div>
                
                <h4 className="font-heading font-semibold text-base text-primary-800 mb-1">
                  {dusun.nama}
                </h4>
                <p className="text-xs text-primary-600 mb-3">
                  Ketua: {dusun.ketua}
                </p>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-cream-50 rounded-lg p-2">
                    <div className="text-xs text-primary-600">Laki-laki</div>
                    <div className="text-sm font-bold text-primary-900">{dusun.lakiLaki}</div>
                  </div>
                  <div className="bg-cream-50 rounded-lg p-2">
                    <div className="text-xs text-primary-600">Perempuan</div>
                    <div className="text-sm font-bold text-primary-900">{dusun.perempuan}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-xs text-primary-500 pt-3 border-t border-cream-200">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-forest-600">{dusun.jumlahKK}</span> KK
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-forest-600">{dusun.jumlahRT}</span> RT
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-forest-600">{dusun.jumlahRW}</span> RW
                  </div>
                </div>
                
                {dusun.keterangan && (
                  <div className="mt-2 text-xs text-forest-600 bg-forest-50 px-2 py-1 rounded-md">
                    {dusun.keterangan}
                  </div>
                )}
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
