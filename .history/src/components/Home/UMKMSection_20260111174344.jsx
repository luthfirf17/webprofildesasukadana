import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiPhone, HiLocationMarker } from 'react-icons/hi';
import SectionTitle from '../UI/SectionTitle';
import Card, { CardImage, CardContent, CardTitle, CardDescription, CardBadge } from '../UI/Card';
import Button from '../UI/Button';
import { umkmData } from '../../data/desaData';

const UMKMSection = () => {
  // Ambil hanya UMKM yang featured
  const featuredUMKM = umkmData.filter(item => item.featured).slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-cream-100 via-cream-50 to-white bg-batik-megamendung relative overflow-hidden">
      {/* Elemen Wayang */}
      <div className="absolute top-20 right-20 text-8xl opacity-5 wayang-animation">🎭</div>
      <div className="absolute bottom-20 left-20 text-8xl opacity-5 wayang-animation" style={{ animationDelay: '1.5s' }}>🎭</div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="UMKM Desa"
          subtitle="Dukung produk lokal dari para pelaku UMKM Desa Sukadana"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredUMKM.map((umkm, index) => (
            <motion.div
              key={umkm.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="group h-full shadow-soft">
                <div className="relative h-48 overflow-hidden">
                  {/* [GANTI: Gambar UMKM - letakkan di /public/images/umkm/] */}
                  <CardImage
                    src={umkm.foto}
                    alt={umkm.nama}
                    className="h-full"
                  />
                  <div className="absolute top-3 left-3">
                    <CardBadge variant="secondary">{umkm.kategori}</CardBadge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <CardTitle className="text-lg">{umkm.nama}</CardTitle>
                  <CardDescription className="line-clamp-2 mb-3">
                    {umkm.deskripsi}
                  </CardDescription>
                  
                  {/* Products */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {umkm.produk.slice(0, 2).map((produk, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-forest-50 text-forest-700 px-2 py-0.5 rounded"
                      >
                        {produk}
                      </span>
                    ))}
                    {umkm.produk.length > 2 && (
                      <span className="text-xs text-primary-500">
                        +{umkm.produk.length - 2} lainnya
                      </span>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-1 text-xs text-primary-600">
                    <div className="flex items-center gap-1">
                      <HiLocationMarker className="text-primary-400" />
                      <span className="truncate">{umkm.alamat}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <HiPhone className="text-primary-400" />
                      <span>{umkm.telepon}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/umkm">
            <Button
              variant="secondary"
              icon={<HiArrowRight />}
              iconPosition="right"
            >
              Lihat Semua UMKM
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default UMKMSection;
