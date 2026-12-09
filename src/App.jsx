import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CompareProvider } from './context/CompareContext';
import { RfqProvider } from './context/RfqContext';
import { WishlistProvider } from './context/WishlistContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const AllCategoriesPage = lazy(() => import('./pages/AllCategoriesPage').then((m) => ({ default: m.AllCategoriesPage })));
const CategoryDetailPage = lazy(() => import('./pages/CategoryDetailPage').then((m) => ({ default: m.CategoryDetailPage })));
const ProductListingPage = lazy(() => import('./pages/ProductListingPage').then((m) => ({ default: m.ProductListingPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const BrandsPage = lazy(() => import('./pages/BrandsPage').then((m) => ({ default: m.BrandsPage })));
const BrandDetailPage = lazy(() => import('./pages/BrandDetailPage').then((m) => ({ default: m.BrandDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const EnquiryPage = lazy(() => import('./pages/EnquiryPage').then((m) => ({ default: m.EnquiryPage })));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage').then((m) => ({ default: m.SearchResultsPage })));
const MobilePreviewPage = lazy(() => import('./pages/MobilePreviewPage').then((m) => ({ default: m.MobilePreviewPage })));
const ComparePage = lazy(() => import('./pages/ComparePage').then((m) => ({ default: m.ComparePage })));
const DownloadCentrePage = lazy(() => import('./pages/DownloadCentrePage').then((m) => ({ default: m.DownloadCentrePage })));
const RfqPage = lazy(() => import('./pages/RfqPage').then((m) => ({ default: m.RfqPage })));
const FansCollectionPage = lazy(() => import('./pages/FansCollectionPage').then((m) => ({ default: m.FansCollectionPage })));
const LightsCollectionPage = lazy(() => import('./pages/LightsCollectionPage').then((m) => ({ default: m.LightsCollectionPage })));
const SwitchGearsCollectionPage = lazy(() => import('./pages/SwitchGearsCollectionPage').then((m) => ({ default: m.SwitchGearsCollectionPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div style={{ padding: '48px 20px', textAlign: 'center', color: '#0B356E', fontWeight: 600 }}>
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <CompareProvider>
      <RfqProvider>
        <WishlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/mobile" element={<MobilePreviewPage />} />
                <Route
                  path="*"
                  element={
                    <Layout>
                      <Suspense fallback={<PageLoader />}>
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/fans" element={<FansCollectionPage />} />
                          <Route path="/lights" element={<LightsCollectionPage />} />
                          <Route path="/switch-gears" element={<SwitchGearsCollectionPage />} />
                          <Route path="/collection" element={<ProductListingPage />} />
                          <Route path="/categories" element={<AllCategoriesPage />} />
                          <Route path="/categories/:categoryId" element={<CategoryDetailPage />} />
                          <Route path="/categories/:categoryId/:subcategoryId" element={<ProductListingPage />} />
                          <Route path="/product/:productId" element={<ProductDetailPage />} />
                          <Route path="/brands" element={<BrandsPage />} />
                          <Route path="/brands/:brandId" element={<BrandDetailPage />} />
                          <Route path="/compare" element={<ComparePage />} />
                          <Route path="/downloads" element={<DownloadCentrePage />} />
                          <Route path="/rfq" element={<RfqPage />} />
                          <Route path="/about" element={<AboutPage />} />
                          <Route path="/contact" element={<ContactPage />} />
                          <Route path="/enquiry" element={<EnquiryPage />} />
                          <Route path="/search" element={<SearchResultsPage />} />
                          <Route path="*" element={<HomePage />} />
                        </Routes>
                      </Suspense>
                    </Layout>
                  }
                />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </WishlistProvider>
      </RfqProvider>
    </CompareProvider>
  );
}
