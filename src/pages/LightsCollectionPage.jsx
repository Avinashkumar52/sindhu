import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  SlidersHorizontal,
  Heart,
  Eye,
  ShoppingCart,
  Scale,
  Check,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  LayoutGrid,
  List,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  BRANDS,
  LIGHTING_PRODUCT_TYPES,
  LIGHTING_WATTAGES,
  LIGHTING_IP_RATINGS,
  LIGHTING_APPLICATIONS,
} from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { ResilientImage } from '../components/ResilientImage';

function LightProductCard({ product, viewMode, onQuickView, cardIdx = 0 }) {
  const [imgIdx, setImgIdx] = useState(0);
  const { compareIds, toggleCompare } = useCompare();
  const { rfqItems, addRfqItem } = useRfq();
  const { wishlistIds, toggleWishlist } = useWishlist();

  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const isCompared = compareIds.includes(product.id);
  const inRfq = rfqItems.some((i) => i.product.id === product.id);
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <div className={`collection-card ${viewMode === 'list' ? 'list-mode' : ''}`}>
      <div className="collection-card-media">
        <button
          type="button"
          className={`wishlist-heart-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart size={16} fill={isWishlisted ? '#DC2626' : 'none'} color={isWishlisted ? '#DC2626' : '#475569'} />
        </button>

        <span className="stock-badge-corner in">
          {BRANDS.find((b) => b.id === product.brandId)?.name || 'SINDHU'}
        </span>

        <Link to={`/product/${product.id}`} className="collection-card-img-link">
          <ResilientImage
            src={images[imgIdx]}
            alt={product.name}
            loading={cardIdx < 6 ? 'eager' : 'lazy'}
            fetchPriority={cardIdx < 2 ? 'high' : undefined}
            fallbackSrc="/images/cat-led.jpg"
          />
        </Link>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="card-slider-btn prev"
              onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
              aria-label="Previous image"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="card-slider-btn next"
              onClick={() => setImgIdx((i) => (i + 1) % images.length)}
              aria-label="Next image"
            >
              <ChevronRight size={14} />
            </button>
          </>
        )}
      </div>

      <div className="collection-card-body">
        <div className="collection-card-topmeta">
          <span className="collection-cat-tag">
            {product.brandId === 'luker' ? `LUKER • ${product.lightingType}` : product.lightingType}
          </span>
          {product.rating && (
            <span className="rating-pill">
              <Star size={11} fill="#F59E0B" color="#F59E0B" />
              <span>{product.rating}</span>
            </span>
          )}
        </div>

        <Link to={`/product/${product.id}`} className="collection-card-title">
          {product.name}
        </Link>

        <div className="collection-card-specs">
          <span>Wattage: {product.wattageValue}</span>
          <span>IP: {product.ipRating}</span>
          <span>App: {product.lightingApp}</span>
        </div>

        <div className="collection-card-actions">
          <button
            type="button"
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center', padding: '8px 10px', fontSize: 12.5 }}
            onClick={() => addRfqItem(product.id, 1)}
          >
            <ShoppingCart size={14} />
            <span>{inRfq ? '+1 Cart' : 'Add to Cart'}</span>
          </button>

          <button
            type="button"
            className="btn-outline"
            style={{ padding: '8px 10px', fontSize: 12.5 }}
            onClick={() => onQuickView(product)}
            title="Quick View"
          >
            <Eye size={14} />
            <span>Quick View</span>
          </button>

          <button
            type="button"
            className={`btn-outline ${isCompared ? 'active' : ''}`}
            onClick={() => toggleCompare(product.id)}
            style={{ padding: '8px 9px' }}
            title="Compare"
            aria-label={`Compare ${product.name}`}
          >
            {isCompared ? <Check size={14} /> : <Scale size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LightsCollectionPage() {
  const [searchParams] = useSearchParams();
  const urlType = searchParams.get('type');
  const urlApp = searchParams.get('app');

  const lightBaseProducts = useMemo(
    () => PRODUCTS.filter((p) => p.collectionCategory === 'Lights'),
    []
  );

  const availableBrands = useMemo(
    () =>
      Array.from(
        new Set(
          lightBaseProducts.map((p) => BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU')
        )
      ),
    [lightBaseProducts]
  );

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState(urlType ? [urlType] : []);
  const [selectedWattages, setSelectedWattages] = useState([]);
  const [selectedIpRatings, setSelectedIpRatings] = useState([]);
  const [selectedApps, setSelectedApps] = useState(urlApp ? [urlApp] : []);

  useEffect(() => {
    setSelectedTypes(urlType ? [urlType] : []);
    setSelectedApps(urlApp ? [urlApp] : []);
  }, [urlType, urlApp]);

  const [openSections, setOpenSections] = useState({
    brands: true,
    lightingTypes: true,
    wattages: true,
    ipRating: true,
    application: true,
  });

  const [showMoreTypes, setShowMoreTypes] = useState(false);
  const [showMoreWattages, setShowMoreWattages] = useState(false);

  const [viewCols, setViewCols] = useState(3);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleValue = (setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
    setVisibleCount(12);
  };

  const filteredLights = useMemo(() => {
    let list = lightBaseProducts.filter((p) => {
      if (selectedBrands.length) {
        const bName = BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';
        if (!selectedBrands.includes(bName)) return false;
      }
      if (selectedTypes.length && !selectedTypes.includes(p.lightingType)) return false;
      if (selectedWattages.length && !selectedWattages.includes(p.wattageValue)) return false;
      if (selectedIpRatings.length && !selectedIpRatings.includes(p.ipRating)) return false;
      if (selectedApps.length && !selectedApps.includes(p.lightingApp)) return false;
      return true;
    });

    if (sortBy === 'best-selling') {
      list = [...list].sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    } else if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'za') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'newest') {
      list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    } else if (sortBy === 'oldest') {
      list = [...list].sort((a, b) => a.createdAt - b.createdAt);
    }
    return list;
  }, [
    lightBaseProducts,
    selectedBrands,
    selectedTypes,
    selectedWattages,
    selectedIpRatings,
    selectedApps,
    sortBy,
  ]);

  const activeChips = [
    ...selectedBrands.map((v) => ({ label: v, clear: () => toggleValue(setSelectedBrands, v) })),
    ...selectedTypes.map((v) => ({ label: v, clear: () => toggleValue(setSelectedTypes, v) })),
    ...selectedWattages.map((v) => ({ label: v, clear: () => toggleValue(setSelectedWattages, v) })),
    ...selectedIpRatings.map((v) => ({ label: v, clear: () => toggleValue(setSelectedIpRatings, v) })),
    ...selectedApps.map((v) => ({ label: v, clear: () => toggleValue(setSelectedApps, v) })),
  ];

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedTypes([]);
    setSelectedWattages([]);
    setSelectedIpRatings([]);
    setSelectedApps([]);
    setVisibleCount(12);
  };

  const getBrandName = (p) => BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';

  const companyScopedLights = useMemo(() => {
    if (!selectedBrands.length) return lightBaseProducts;
    return lightBaseProducts.filter((p) => selectedBrands.includes(getBrandName(p)));
  }, [lightBaseProducts, selectedBrands]);

  const countFor = (predicate) => companyScopedLights.filter(predicate).length;
  const brandCountFor = (brandName) => lightBaseProducts.filter((p) => getBrandName(p) === brandName).length;

  const availableTypes = LIGHTING_PRODUCT_TYPES.filter((val) => countFor((p) => p.lightingType === val) > 0);
  const availableWattages = LIGHTING_WATTAGES.filter((val) => countFor((p) => p.wattageValue === val) > 0);
  const availableIpRatings = LIGHTING_IP_RATINGS.filter((val) => countFor((p) => p.ipRating === val) > 0);
  const availableApps = LIGHTING_APPLICATIONS.filter((val) => countFor((p) => p.lightingApp === val) > 0);

  const displayedLights = filteredLights.slice(0, visibleCount);
  const visibleTypesList = showMoreTypes ? availableTypes : availableTypes.slice(0, 5);
  const visibleWattagesList = showMoreWattages ? availableWattages : availableWattages.slice(0, 5);

  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      {/* Promotional Banner */}
      <div className="collection-banner">
        <div className="container collection-banner-inner">
          <div>
            <nav className="breadcrumb" style={{ color: '#CBD5E1', marginBottom: 10 }} aria-label="Breadcrumb">
              <Link to="/" style={{ color: '#E2E8F0' }}>Home</Link>
              <ChevronRight size={14} />
              <span style={{ color: '#FFCF25', fontWeight: 700 }}>Lights Collection</span>
            </nav>
            <h1>{urlType || 'LUKER USA LED Lighting Collection'}</h1>
            <p>
              Complete range of LED Bulbs, Lumos Tubes, Iris &amp; Elegant Slim Panels, Corvus COBs,
              Fuoco Magnetic Track, Strada Street, Alcor Flood, Avior High Bay &amp; Soltero Solar Lights.
            </p>
          </div>
          <div className="collection-banner-img-wrap">
            <img src="/images/led/p03_f1.jpg" alt="SINDHU LUKER USA LED Lights Collection" />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Service Benefits (3 Cards) */}
        <div className="service-benefits-grid">
          <div className="service-benefit-card">
            <Truck size={24} className="service-benefit-icon" />
            <div>
              <div className="service-benefit-title">Free Delivery</div>
              <div className="service-benefit-sub">On qualifying project &amp; bulk enquiries</div>
            </div>
          </div>
          <div className="service-benefit-card">
            <RotateCcw size={24} className="service-benefit-icon" />
            <div>
              <div className="service-benefit-title">Easy Return – 14 days</div>
              <div className="service-benefit-sub">Hassle-free replacement support</div>
            </div>
          </div>
          <div className="service-benefit-card">
            <ShieldCheck size={24} className="service-benefit-icon" />
            <div>
              <div className="service-benefit-title">1-Year Warranty</div>
              <div className="service-benefit-sub">Up to 3 Years Commercial LED Warranty</div>
            </div>
          </div>
        </div>

        {/* Mobile Filter + Sort Bar */}
        <div className="mobile-filter-bar">
          <button
            type="button"
            className="btn-outline"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal size={16} />
            <span>Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort lights"
            style={{ flex: 1, padding: '9px 12px', borderRadius: 8, border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: 13.5 }}
          >
            <option value="featured">Featured</option>
            <option value="best-selling">Best Selling</option>
            <option value="az">Alphabetically A–Z</option>
            <option value="za">Alphabetically Z–A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>

        <div className="listing-layout">
          {mobileFiltersOpen && (
            <div className="filter-drawer-backdrop" onClick={() => setMobileFiltersOpen(false)} aria-hidden="true" />
          )}

          {/* Advanced Lighting Filter Sidebar */}
          <aside className={`filters-sidebar ${mobileFiltersOpen ? 'open-mobile-drawer' : ''}`}>
            <div className="filters-header">
              <span>Lighting Filters</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  style={{ background: 'none', border: 'none', color: '#DC2626', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
                >
                  Clear All
                </button>
                <button
                  type="button"
                  className="mobile-close-filter-btn"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Brands */}
            {availableBrands.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('brands')}>
                  <span>Brands</span>
                  {openSections.brands ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.brands &&
                  availableBrands.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(val)}
                        onChange={() => toggleValue(setSelectedBrands, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({brandCountFor(val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Lighting Products (with Show More / Show Less) */}
            {availableTypes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('lightingTypes')}>
                  <span>Lighting Products</span>
                  {openSections.lightingTypes ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.lightingTypes && (
                  <>
                    {visibleTypesList.map((val) => (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(val)}
                          onChange={() => toggleValue(setSelectedTypes, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({countFor((p) => p.lightingType === val)})</span>
                      </label>
                    ))}
                    {availableTypes.length > 5 && (
                      <button
                        type="button"
                        className="show-more-btn"
                        onClick={() => setShowMoreTypes((v) => !v)}
                      >
                        {showMoreTypes ? 'Show Less' : `Show More (${availableTypes.length - 5})`}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Wattage (W) (with Show More / Show Less) */}
            {availableWattages.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('wattages')}>
                  <span>Wattage (W)</span>
                  {openSections.wattages ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.wattages && (
                  <>
                    {visibleWattagesList.map((val) => (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedWattages.includes(val)}
                          onChange={() => toggleValue(setSelectedWattages, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({countFor((p) => p.wattageValue === val)})</span>
                      </label>
                    ))}
                    {availableWattages.length > 5 && (
                      <button
                        type="button"
                        className="show-more-btn"
                        onClick={() => setShowMoreWattages((v) => !v)}
                      >
                        {showMoreWattages ? 'Show Less' : `Show More (${availableWattages.length - 5})`}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {/* IP Rating */}
            {availableIpRatings.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('ipRating')}>
                  <span>IP Rating</span>
                  {openSections.ipRating ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.ipRating &&
                  availableIpRatings.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedIpRatings.includes(val)}
                        onChange={() => toggleValue(setSelectedIpRatings, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.ipRating === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Application */}
            {availableApps.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('application')}>
                  <span>Application</span>
                  {openSections.application ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.application &&
                  availableApps.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedApps.includes(val)}
                        onChange={() => toggleValue(setSelectedApps, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.lightingApp === val)})</span>
                    </label>
                  ))}
              </div>
            )}
          </aside>

          {/* Right Column */}
          <div>
            <div className="product-toolbar">
              <div className="toolbar-count">
                Showing <strong>{displayedLights.length}</strong> of <strong>{filteredLights.length}</strong> Lights
              </div>

              <div className="toolbar-controls">
                <div className="view-switcher" role="group" aria-label="Grid and list view options">
                  {[2, 3, 4].map((cols) => (
                    <button
                      key={cols}
                      type="button"
                      className={`view-btn ${viewMode === 'grid' && viewCols === cols ? 'active' : ''}`}
                      onClick={() => {
                        setViewMode('grid');
                        setViewCols(cols);
                      }}
                    >
                      <LayoutGrid size={14} />
                      <span>{cols}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    <List size={14} />
                    <span>List</span>
                  </button>
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort lights"
                  className="toolbar-sort-select"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="best-selling">Best Selling</option>
                  <option value="az">Alphabetically A–Z</option>
                  <option value="za">Alphabetically Z–A</option>
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="active-filters-bar">
                {activeChips.map((chip) => (
                  <button key={chip.label} type="button" className="active-filter-chip" onClick={chip.clear}>
                    <span>{chip.label}</span>
                    <X size={13} />
                  </button>
                ))}
                <button type="button" className="clear-chips-btn" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            )}

            {filteredLights.length === 0 ? (
              <div className="surface-panel" style={{ textAlign: 'center', padding: 48 }}>
                <h3 style={{ color: '#0B356E', marginBottom: 8 }}>No Matching Lights Found</h3>
                <p style={{ margin: '0 0 18px', color: '#475569' }}>
                  Try clearing some filters to view all available lighting products.
                </p>
                <button type="button" className="btn-primary" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className={viewMode === 'list' ? 'collection-list-stack' : `collection-grid cols-${viewCols}`}>
                  {displayedLights.map((light, idx) => (
                    <LightProductCard
                      key={light.id}
                      product={light}
                      viewMode={viewMode}
                      onQuickView={setQuickViewProduct}
                      cardIdx={idx}
                    />
                  ))}
                </div>

                {visibleCount < filteredLights.length && (
                  <div style={{ textAlign: 'center', marginTop: 28 }}>
                    <button type="button" className="btn-primary" onClick={() => setVisibleCount((c) => c + 12)}>
                      Load More Lights ({filteredLights.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
