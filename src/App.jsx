import React, { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CompareProvider } from './context/CompareContext';
import { RfqProvider } from './context/RfqContext';
import { WishlistProvider } from './context/WishlistContext';
import { Layout } from './components/Layout';
import { LaunchCountdown } from './components/LaunchCountdown';
import { HomePage } from './pages/HomePage';
import { resolveSeoForPath } from './data/seoConfig';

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
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const FansCollectionPage = lazy(() => import('./pages/FansCollectionPage').then((m) => ({ default: m.FansCollectionPage })));
const LightsCollectionPage = lazy(() => import('./pages/LightsCollectionPage').then((m) => ({ default: m.LightsCollectionPage })));
const SwitchGearsCollectionPage = lazy(() => import('./pages/SwitchGearsCollectionPage').then((m) => ({ default: m.SwitchGearsCollectionPage })));
const PolicyPage = lazy(() => import('./pages/PolicyPage').then((m) => ({ default: m.PolicyPage })));

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const seo = resolveSeoForPath(pathname, search);
    document.title = seo.title;

    const ensureMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    ensureMeta('name', 'description', seo.description);
    ensureMeta('name', 'keywords', seo.keywords);
    ensureMeta('property', 'og:title', seo.title);
    ensureMeta('property', 'og:description', seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${seo.url || pathname}`);
  }, [pathname, search]);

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
  const [showLaunch, setShowLaunch] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('launch') === '0') return false;
    if (params.get('launch') === '1') return true;
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    return cleanPath === '/';
  });

  return (
    <CompareProvider>
      <RfqProvider>
        <WishlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            {showLaunch && <LaunchCountdown onComplete={() => setShowLaunch(false)} />}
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
                          <Route path="/products/fans" element={<FansCollectionPage />} />
                          <Route path="/products/led-lighting" element={<LightsCollectionPage />} />
                          <Route path="/products/decorative-lighting" element={<LightsCollectionPage />} />
                          <Route path="/products/outdoor-industrial-lighting" element={<LightsCollectionPage />} />
                          <Route path="/products/wires-cables" element={<ProductListingPage forcedCategoryId="wires-cables" />} />
                          <Route path="/products/wires" element={<ProductListingPage forcedCategoryId="wires" />} />
                          <Route path="/products/cables" element={<ProductListingPage forcedCategoryId="cables" />} />
                          <Route path="/products/switchgear-protection" element={<SwitchGearsCollectionPage />} />
                          <Route path="/products/switches-electrical-fittings" element={<SwitchGearsCollectionPage />} />
                          <Route path="/products/home-appliances" element={<ProductListingPage forcedCategoryId="home-appliances" />} />
                          <Route path="/collection" element={<ProductListingPage />} />
                          <Route path="/categories" element={<AllCategoriesPage />} />
                          <Route path="/categories/:categoryId" element={<CategoryDetailPage />} />
                          <Route path="/categories/:categoryId/:subcategoryId" element={<ProductListingPage />} />
                          <Route path="/product/:productId" element={<ProductDetailPage />} />
                          <Route path="/brands" element={<BrandsPage />} />
                          <Route path="/brands/:brandId" element={<BrandDetailPage />} />
                          <Route path="/compare" element={<ComparePage />} />
                          <Route path="/downloads" element={<DownloadCentrePage />} />
                          <Route path="/cart" element={<CartPage />} />
                          <Route path="/rfq" element={<CartPage />} />
                          <Route path="/about" element={<AboutPage mode="about" />} />
                          <Route path="/company" element={<AboutPage mode="company" />} />
                          <Route path="/contact" element={<ContactPage />} />
                          <Route path="/enquiry" element={<EnquiryPage />} />
                          <Route path="/search" element={<SearchResultsPage />} />
                          <Route path="/policies" element={<PolicyPage />} />
                          <Route path="/policies/:slug" element={<PolicyPage />} />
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
