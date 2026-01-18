import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPhone, HiLocationMarker, HiSearch, HiTrendingUp, HiGlobeAlt, HiUsers } from 'react-icons/hi';
import SectionTitle from '../components/UI/SectionTitle';
import Card, { CardImage, CardContent, CardTitle, CardDescription, CardBadge } from '../components/UI/Card';
import Button from '../components/UI/Button';
import { umkmData, kategoriUMKM, desaInfo } from '../data/desaData';

const UMKMPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter UMKM
  const filteredUMKM = umkmData.filter(umkm => {
    const matchCategory = selectedCategory === 'Semua' || umkm.kategori === selectedCategory;
    const matchSearch = umkm.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       umkm.deskripsi.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-800 to-forest-800 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              UMKM Desa Sukadana
            </h1>
            <p className="text-xl text-cream-200 max-w-3xl mx-auto">
              Dukung produk lokal dan ekonomi desa dengan berbelanja dari UMKM kami
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kerupuk Kulit Highlight Section */}
      <section className="py-16 bg-gradient-to-br from-primary-600 via-primary-700 to-forest-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Sentra Kerupuk Kulit Priangan Timur
            </h2>
            <p className="text-cream-200 text-lg max-w-3xl mx-auto">
              Desa Sukadana dikenal sebagai sentra produksi kerupuk kulit terbesar di wilayah Tasikmalaya Utara,
              dengan industri yang telah berkembang lebih dari 30 tahun
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <HiTrendingUp className="text-2xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">30+</h3>
              <p className="text-cream-200">Tahun Berdiri</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-white">🏭</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">4</h3>
              <p className="text-cream-200">Pabrik Besar</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-white">⚡</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">500 kg</h3>
              <p className="text-cream-200">Kapasitas/Hari</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <HiGlobeAlt className="text-2xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Ekspor</h3>
              <p className="text-cream-200">Malaysia & Brunei</p>
            </motion.div>
          </div>

          {/* Info Boxes */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <HiUsers className="text-2xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Dampak Ekonomi</h4>
                  <p className="text-cream-200 leading-relaxed">
                    Menyerap ratusan tenaga kerja lokal dan memberdayakan ibu-ibu rumah tangga 
                    dengan penghasilan ratusan ribu rupiah per minggu. Perputaran uang mencapai 
                    ratusan juta rupiah per bulan.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl text-white">📍</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Jangkauan Pasar</h4>
                  <p className="text-cream-200 leading-relaxed">
                    Produk telah menembus pasar lokal (Tasikmalaya, Ciamis), nasional 
                    (Jakarta, Bandung, Semarang, Surabaya), hingga ekspor ke Malaysia 
                    dan Brunei Darussalam.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full md:w-96">
                <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                <input
                  type="text"
                  placeholder="Cari UMKM..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {kategoriUMKM.map((kategori) => (
                  <button
                    key={kategori}
                    onClick={() => setSelectedCategory(kategori)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      selectedCategory === kategori
                        ? 'bg-primary-500 text-white shadow-soft'
                        : 'bg-cream-100 text-primary-700 hover:bg-cream-200'
                    }`}
                  >
                    {kategori}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UMKM Grid */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredUMKM.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredUMKM.map((umkm, index) => (
                <motion.div
                  key={umkm.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <Card className="group h-full shadow-soft">
                    <div className="relative h-56 overflow-hidden">
                      {/* [GANTI: Gambar UMKM] */}
                      <CardImage
                        src={umkm.foto}
                        alt={umkm.nama}
                        className="h-full"
                      />
                      <div className="absolute top-3 left-3">
                        <CardBadge variant="secondary">{umkm.kategori}</CardBadge>
                      </div>
                      {umkm.featured && (
                        <div className="absolute top-3 right-3">
                          <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                            ⭐ Unggulan
                          </span>
                        </div>
                      )}
                    </div>
                    <CardContent>
                      <CardTitle>{umkm.nama}</CardTitle>
                      <p className="text-primary-600 text-sm mb-3">
                        Pemilik: {umkm.pemilik}
                      </p>
                      <CardDescription className="line-clamp-2 mb-4">
                        {umkm.deskripsi}
                      </CardDescription>
                      
                      {/* Products */}
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-primary-700 mb-2">
                          Produk:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {umkm.produk.map((produk, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-forest-50 text-forest-700 px-2 py-1 rounded"
                            >
                              {produk}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Contact */}
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-primary-600">
                          <HiLocationMarker className="text-primary-400 mt-0.5 flex-shrink-0" />
                          <span className="line-clamp-2">{umkm.alamat}</span>
                        </div>
                        <div className="flex items-center gap-2 text-primary-600">
                          <HiPhone className="text-primary-400 flex-shrink-0" />
                          <a
                            href={`tel:${umkm.telepon}`}
                            className="hover:text-forest-600 transition-colors duration-300"
                          >
                            {umkm.telepon}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔍</span>
              </div>
              <h3 className="text-2xl font-heading font-semibold text-primary-800 mb-2">
                UMKM Tidak Ditemukan
              </h3>
              <p className="text-primary-600">
                Coba ubah kategori atau kata kunci pencarian Anda
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-forest-700 to-forest-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Ingin Mendaftarkan UMKM Anda?
            </h2>
            <p className="text-cream-200 text-lg mb-8">
              Hubungi kantor desa untuk mendaftarkan usaha Anda dan bergabung 
              dengan komunitas UMKM Desa Sukadana
            </p>
            <Button variant="cream" size="lg">
              Hubungi Kantor Desa
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default UMKMPage;
