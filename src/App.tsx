import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { EnquiryModal } from './components/EnquiryModal.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { QuickViewModal } from './components/QuickViewModal.tsx';
import { SearchOverlay } from './components/SearchOverlay.tsx';
import { ToastNotification } from './components/ToastNotification.tsx';
import { WishlistDrawer } from './components/WishlistDrawer.tsx';
import { StoreProvider } from './context/StoreContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { BridalEditPage } from './pages/BridalEditPage.tsx';
import { CategoryPage } from './pages/CategoryPage.tsx';
import { CollectionsOverviewPage } from './pages/CollectionsOverviewPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { ProductDetailPage } from './pages/ProductDetailPage.tsx';
import { ReviewsPage } from './pages/ReviewsPage.tsx';
import { SearchPage } from './pages/SearchPage.tsx';
import { WishlistPage } from './pages/WishlistPage.tsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/collections" element={<CollectionsOverviewPage />} />
          <Route path="/collections/:slug" element={<CategoryPage mode="category" />} />
          <Route path="/new-arrivals" element={<CategoryPage mode="new-arrivals" />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/bridal-edit" element={<BridalEditPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage mode="contact" />} />
          <Route path="/visit-store" element={<ContactPage mode="visit-store" />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <StoreProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-ivory text-ink">
            <Header />
            <AnimatedRoutes />
            <Footer />
            <SearchOverlay />
            <WishlistDrawer />
            <QuickViewModal />
            <EnquiryModal />
            <ToastNotification />
          </div>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
