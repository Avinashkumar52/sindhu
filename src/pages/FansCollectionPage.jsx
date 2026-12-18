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
import { PRODUCTS, BRANDS, FAN_FINISHES } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { QuickViewModal } from '../components/QuickViewModal';

const FAN_FILTER_OPTIONS = {
  series: [
    'Aero Series',
    'Energy Efficient BLDC Fans',
    'Vintage Fans',
    'Decorative Fans',
    'Classic Fans',
    'TPW Fans',
    'Exhaust Fans',
    'Industrial Fans',
  ],
  sweepSize: ['1200 mm', 'Below 1200 mm', 'Above 1200 mm'],
  motorTech: ['BLDC', 'Regular'],
  controllerType: ['Regulator', 'Remote'],
  speedCount: ['5', '5 + Boost Mode', '6 + Boost Mode'],
  finish: FAN_FINISHES,
};

const FINISH_SWATCHES = {
  'Walnut Brown': '#6B4226',
  'Matte White': '#F8FAFC',
  'Metallic Grey': '#94A3B8',
  'Espresso Brown': '#3E2723',
  'Champagne Gold': '#D4AF37',
  Rosewood: '#7F1D1D',
  'Matte Black': '#111827',
  'Pearl Ivory': '#FEF3C7',
  'Brushed Nickel': '#CBD5E1',
  'Teak Wood': '#B45309',
};

function FanProductCard({ product, viewMode, onQuickView }) {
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
          <img src={images[imgIdx]} alt={product.name} loading="lazy" />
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
          <span className="collection-cat-tag">{product.fanSeries || product.motorTech} • {product.shape || product.sweepSize}</span>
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

        {product.subtitle && (
          <div style={{ fontSize: 11.5, color: '#E85A1B', fontWeight: 700, marginBottom: 4 }}>
            {product.subtitle}
          </div>
        )}

        <div className="collection-card-specs">
          {product.airDelivery && <span>Air: {product.airDelivery}</span>}
          {product.rpm && <span>{product.rpm}</span>}
          {product.wattage && <span>Power: {product.wattage}</span>}
          <span>Finish: {product.finish}</span>
          {product.warranty && <span>{product.warranty}</span>}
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

          <Link to={`/product/${product.id}`} className="btn-outline" style={{ padding: '8px 10px', fontSize: 12.5 }}>
            View
          </Link>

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

export function FansCollectionPage() {
  const [searchParams] = useSearchParams();
  const urlSeries = searchParams.get('series');
  const urlMotor = searchParams.get('motor');
  const urlType = searchParams.get('type');
  const urlUse = searchParams.get('use');
  const urlSegment = searchParams.get('segment');
  const urlFinishGroup = searchParams.get('finishGroup');
  const urlFeature = searchParams.get('feature');

  const fanBaseProducts = useMemo(
    () => PRODUCTS.filter((p) => p.collectionCategory === 'Fans'),
    []
  );

  const getBrandName = (p) => BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';

  const urlScopedFans = useMemo(
    () =>
      fanBaseProducts.filter((p) => {
        if (urlType && p.productType !== urlType) return false;
        if (urlUse && p.fanUse !== urlUse) return false;
        if (urlSegment && p.fanSegment !== urlSegment) return false;
        if (urlFinishGroup && p.fanFinishGroup !== urlFinishGroup) return false;
        if (urlFeature && urlFeature !== 'Remote' && urlFeature !== 'Regulator') {
          if (!p.fanFeatures || !p.fanFeatures.includes(urlFeature)) return false;
        }
        return true;
      }),
    [fanBaseProducts, urlType, urlUse, urlSegment, urlFinishGroup, urlFeature]
  );

  const availableBrands = useMemo(
    () =>
      Array.from(new Set(urlScopedFans.map(getBrandName))).sort((a, b) => {
        if (a === 'SINDHU') return 1;
        if (b === 'SINDHU') return -1;
        return a.localeCompare(b);
      }),
    [urlScopedFans]
  );

  const [selectedSeries, setSelectedSeries] = useState(urlSeries ? [urlSeries] : []);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSweeps, setSelectedSweeps] = useState([]);
  const [selectedMotors, setSelectedMotors] = useState(urlMotor ? [urlMotor] : []);
  const [selectedControllers, setSelectedControllers] = useState(
    urlFeature === 'Remote' || urlFeature === 'Regulator' ? [urlFeature] : []
  );
  const [selectedSpeeds, setSelectedSpeeds] = useState([]);
  const [selectedFinishes, setSelectedFinishes] = useState([]);

  useEffect(() => {
    setSelectedSeries(urlSeries ? [urlSeries] : []);
    setSelectedMotors(urlMotor ? [urlMotor] : []);
    setSelectedControllers(urlFeature === 'Remote' || urlFeature === 'Regulator' ? [urlFeature] : []);
  }, [urlSeries, urlMotor, urlFeature]);

  const [openSections, setOpenSections] = useState({
    series: true,
    brands: true,
    sweepSize: true,
    motorTech: true,
    controllerType: true,
    speedCount: true,
    finish: true,
  });

  const [viewCols, setViewCols] = useState(3);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(9);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleValue = (setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
    setVisibleCount(9);
  };

  const filteredFans = useMemo(() => {
    let list = fanBaseProducts.filter((p) => {
      if (urlType && p.productType !== urlType) return false;
      if (urlUse && p.fanUse !== urlUse) return false;
      if (urlSegment && p.fanSegment !== urlSegment) return false;
      if (urlFinishGroup && p.fanFinishGroup !== urlFinishGroup) return false;
      if (urlFeature && urlFeature !== 'Remote' && urlFeature !== 'Regulator') {
        if (!p.fanFeatures || !p.fanFeatures.includes(urlFeature)) return false;
      }

      if (selectedSeries.length && !selectedSeries.includes(p.fanSeries)) return false;
      if (selectedBrands.length) {
        const bName = BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';
        if (!selectedBrands.includes(bName)) return false;
      }
      if (selectedSweeps.length && !selectedSweeps.includes(p.sweepSize)) return false;
      if (selectedMotors.length && !selectedMotors.includes(p.motorTech)) return false;
      if (selectedControllers.length && !selectedControllers.includes(p.controllerType)) return false;
      if (selectedSpeeds.length && !selectedSpeeds.includes(p.speedCount)) return false;
      if (selectedFinishes.length && !selectedFinishes.includes(p.finish)) return false;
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
    fanBaseProducts,
    urlType,
    urlUse,
    urlSegment,
    urlFinishGroup,
    urlFeature,
    selectedSeries,
    selectedBrands,
    selectedSweeps,
    selectedMotors,
    selectedControllers,
    selectedSpeeds,
    selectedFinishes,
    sortBy,
  ]);

  const activeChips = [
    ...selectedSeries.map((v) => ({ label: v, clear: () => toggleValue(setSelectedSeries, v) })),
    ...selectedBrands.map((v) => ({ label: v, clear: () => toggleValue(setSelectedBrands, v) })),
    ...selectedSweeps.map((v) => ({ label: v, clear: () => toggleValue(setSelectedSweeps, v) })),
    ...selectedMotors.map((v) => ({ label: `${v} Motor`, clear: () => toggleValue(setSelectedMotors, v) })),
    ...selectedControllers.map((v) => ({ label: v, clear: () => toggleValue(setSelectedControllers, v) })),
    ...selectedSpeeds.map((v) => ({ label: `${v} Speeds`, clear: () => toggleValue(setSelectedSpeeds, v) })),
    ...selectedFinishes.map((v) => ({ label: v, clear: () => toggleValue(setSelectedFinishes, v) })),
  ];

  const clearAllFilters = () => {
    setSelectedSeries([]);
    setSelectedBrands([]);
    setSelectedSweeps([]);
    setSelectedMotors([]);
    setSelectedControllers([]);
    setSelectedSpeeds([]);
    setSelectedFinishes([]);
    setVisibleCount(9);
  };

  const companyScopedFans = useMemo(() => {
    if (!selectedBrands.length) return urlScopedFans;
    return urlScopedFans.filter((p) => selectedBrands.includes(getBrandName(p)));
  }, [urlScopedFans, selectedBrands]);

  const countFor = (predicate) => companyScopedFans.filter(predicate).length;
  const brandCountFor = (brandName) => urlScopedFans.filter((p) => getBrandName(p) === brandName).length;

  const availableSeries = FAN_FILTER_OPTIONS.series.filter((val) => countFor((p) => p.fanSeries === val) > 0);
  const availableSweeps = FAN_FILTER_OPTIONS.sweepSize.filter((val) => countFor((p) => p.sweepSize === val) > 0);
  const availableMotors = FAN_FILTER_OPTIONS.motorTech.filter((val) => countFor((p) => p.motorTech === val) > 0);
  const availableControllers = FAN_FILTER_OPTIONS.controllerType.filter((val) => countFor((p) => p.controllerType === val) > 0);
  const availableSpeeds = FAN_FILTER_OPTIONS.speedCount.filter((val) => countFor((p) => p.speedCount === val) > 0);
  const availableFinishes = FAN_FILTER_OPTIONS.finish.filter((val) => countFor((p) => p.finish === val) > 0);

  const displayedFans = filteredFans.slice(0, visibleCount);

  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      {/* Promotional Banner */}
      <div className="collection-banner">
        <div className="container collection-banner-inner">
          <div>
            <nav className="breadcrumb" style={{ color: '#CBD5E1', marginBottom: 10 }} aria-label="Breadcrumb">
              <Link to="/" style={{ color: '#E2E8F0' }}>Home</Link>
              <ChevronRight size={14} />
              <span style={{ color: '#FFCF25', fontWeight: 700 }}>Fans Collection</span>
            </nav>
            <h1>{urlSeries || urlSegment || urlType || 'Orient Electric Fans Collection'}</h1>
            <p>
              Explore Aero Series, Energy Efficient BLDC, Vintage, Decorative, Classic, TPW, Exhaust,
              and Industrial fans with full sweep, CMM, RPM, wattage, and warranty specifications.
            </p>
          </div>
          <div className="collection-banner-img-wrap">
            <img src="/images/fans/p07_1.jpg" alt="SINDHU Orient Electric Fans Collection" />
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
              <div className="service-benefit-sub">Up to 5 Years Motor Warranty on BLDC</div>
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
            aria-label="Sort fans"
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

          {/* Advanced Fans Filter Sidebar */}
          <aside className={`filters-sidebar ${mobileFiltersOpen ? 'open-mobile-drawer' : ''}`}>
            <div className="filters-header">
              <span>Fan Filters</span>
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

            {/* Brands (Companies) */}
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

            {/* Fan Series */}
            {availableSeries.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('series')}>
                  <span>Fan Series</span>
                  {openSections.series ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.series &&
                  availableSeries.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedSeries.includes(val)}
                        onChange={() => toggleValue(setSelectedSeries, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.fanSeries === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Sweep Size */}
            {availableSweeps.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('sweepSize')}>
                  <span>Sweep Size</span>
                  {openSections.sweepSize ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.sweepSize &&
                  availableSweeps.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedSweeps.includes(val)}
                        onChange={() => toggleValue(setSelectedSweeps, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.sweepSize === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Motor Technology */}
            {availableMotors.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('motorTech')}>
                  <span>Motor Technology</span>
                  {openSections.motorTech ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.motorTech &&
                  availableMotors.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedMotors.includes(val)}
                        onChange={() => toggleValue(setSelectedMotors, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.motorTech === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Controller Type */}
            {availableControllers.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('controllerType')}>
                  <span>Controller Type</span>
                  {openSections.controllerType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.controllerType &&
                  availableControllers.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedControllers.includes(val)}
                        onChange={() => toggleValue(setSelectedControllers, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.controllerType === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Number of Speed */}
            {availableSpeeds.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('speedCount')}>
                  <span>Number of Speed</span>
                  {openSections.speedCount ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.speedCount &&
                  availableSpeeds.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedSpeeds.includes(val)}
                        onChange={() => toggleValue(setSelectedSpeeds, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.speedCount === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Color / Finish */}
            {availableFinishes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('finish')}>
                  <span>Color / Finish</span>
                  {openSections.finish ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.finish &&
                  availableFinishes.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedFinishes.includes(val)}
                        onChange={() => toggleValue(setSelectedFinishes, val)}
                      />
                      <span className="color-dot" style={{ background: FINISH_SWATCHES[val] || '#CBD5E1' }} />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.finish === val)})</span>
                    </label>
                  ))}
              </div>
            )}
          </aside>

          {/* Right Column */}
          <div>
            <div className="product-toolbar">
              <div className="toolbar-count">
                Showing <strong>{displayedFans.length}</strong> of <strong>{filteredFans.length}</strong> Fans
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
                  aria-label="Sort fans"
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

            {filteredFans.length === 0 ? (
              <div className="surface-panel" style={{ textAlign: 'center', padding: 48 }}>
                <h3 style={{ color: '#0B356E', marginBottom: 8 }}>No Matching Fans Found</h3>
                <p style={{ margin: '0 0 18px', color: '#475569' }}>
                  Try clearing some filters to view all available fans.
                </p>
                <button type="button" className="btn-primary" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className={viewMode === 'list' ? 'collection-list-stack' : `collection-grid cols-${viewCols}`}>
                  {displayedFans.map((fan) => (
                    <FanProductCard
                      key={fan.id}
                      product={fan}
                      viewMode={viewMode}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>

                {visibleCount < filteredFans.length && (
                  <div style={{ textAlign: 'center', marginTop: 28 }}>
                    <button type="button" className="btn-primary" onClick={() => setVisibleCount((c) => c + 9)}>
                      Load More Fans ({filteredFans.length - visibleCount} remaining)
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
