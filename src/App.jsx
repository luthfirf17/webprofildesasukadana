import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import UMKMPage from './pages/UMKMPage';
import WisataPage from './pages/WisataPage';
import PemerintahanPage from './pages/PemerintahanPage';
import GaleriPage from './pages/GaleriPage';
import KontakPage from './pages/KontakPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/umkm" element={<UMKMPage />} />
          <Route path="/wisata" element={<WisataPage />} />
          <Route path="/pemerintahan" element={<PemerintahanPage />} />
          <Route path="/galeri" element={<GaleriPage />} />
          <Route path="/kontak" element={<KontakPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
