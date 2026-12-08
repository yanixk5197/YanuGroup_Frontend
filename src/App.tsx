import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const DownloadsPage = lazy(() => import('./pages/DownloadsPage'));
const ExposedYPage = lazy(() => import('./pages/ExposedYPage'));
const ShopPage = lazy(() => import('./pages/ShopPage'));
const AsciiArtPage = lazy(() => import('./pages/AsciiArtPage'));
const ImpressumPage = lazy(() => import('./pages/ImpressumPage'));
const AgbPage = lazy(() => import('./pages/AgbPage'));
const DatenschutzPage = lazy(() => import('./pages/DatenschutzPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <Layout>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/exposedy" element={<ExposedYPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/asciiart" element={<AsciiArtPage />} />
          <Route path="/impressum" element={<ImpressumPage />} />
          <Route path="/agb" element={<AgbPage />} />
          <Route path="/datenschutz" element={<DatenschutzPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
