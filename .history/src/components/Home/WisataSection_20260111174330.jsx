import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import SectionTitle from '../UI/SectionTitle';
import Card, { CardImage, CardContent, CardTitle, CardDescription, CardBadge } from '../UI/Card';
import Button from '../UI/Button';
import { wisataData } from '../../data/desaData';

const WisataSection = () => {
  // Ambil hanya wisata yang featured
  const featuredWisata = wisataData.filter(item => item.featured).slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-white bg-batik-kawung relative overflow-hidden">
      {/* Ornamen Kujang */}
      <div className="absolute top-10 left-10 kujang-ornament opacity-10"></div>
      <div className="absolute bottom-10 right-10 kujang-ornament opacity-10" style={{ transform: 'rotate(180deg)' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Wisata Religi"
          subtitle="Jelajahi destinasi wisata religi yang menjadi kebanggaan Desa Sukadana"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredWisata.map((wisata, index) => (
            <motion.div
              key={wisata.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="group h-full shadow-soft">
                <div className="relative h-56 overflow-hidden">
                  {/* [GANTI: Gambar wisata - letakkan di /public/images/wisata/] */}
                  <CardImage
                    src={wisata.gambar[0]}
                    alt={wisata.nama}
                    className="h-full"
                    overlay
                  />
                  <div className="absolute top-4 left-4">
                    <CardBadge variant="primary">{wisata.kategori}</CardBadge>
                  </div>
                </div>
                <CardContent>
                  <CardTitle>{wisata.nama}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-primary-500 mb-3">
                    <span>📍</span>
                    <span>{wisata.lokasi}</span>
                  </div>
                  <CardDescription className="line-clamp-3">
                    {wisata.deskripsi}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {wisata.fasilitas.slice(0, 3).map((fasilitas, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-cream-200 text-primary-700 px-2 py-1 rounded-full"
                      >
                        {fasilitas}
                      </span>
                    ))}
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
          <Link to="/wisata">
            <Button
              variant="primary"
              icon={<HiArrowRight />}
              iconPosition="right"
            >
              Lihat Semua Wisata
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WisataSection;
