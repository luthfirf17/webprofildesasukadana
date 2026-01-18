import { useEffect } from 'react';
import HeroSection from '../components/Home/HeroSection';
import AboutSection from '../components/Home/AboutSection';
import WisataSection from '../components/Home/WisataSection';
import UMKMSection from '../components/Home/UMKMSection';
import PemerintahanSection from '../components/Home/PemerintahanSection';
import GaleriSection from '../components/Home/GaleriSection';
import LayananSection from '../components/Home/LayananSection';
import CTASection from '../components/Home/CTASection';

const HomePage = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WisataSection />
      <UMKMSection />
      <PemerintahanSection />
      <GaleriSection />
      <LayananSection />
      <CTASection />
    </>
  );
};

export default HomePage;
