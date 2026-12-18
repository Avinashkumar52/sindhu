import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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
  SWITCHGEAR_PRODUCT_TYPES,
  SWITCHGEAR_WAYS,
  SWITCHGEAR_POLES,
  SWITCHGEAR_PHASES,
  SWITCHGEAR_VOLTAGES,
  SWITCHGEAR_CURRENTS,
  SWITCHGEAR_SHORT_CIRCUIT,
} from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { QuickViewModal } from '../components/QuickViewModal';

function SwitchGearCard({ product, viewMode, onQuickView }) {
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
          <span className="collection-cat-tag">{product.poleType} • {product.wayConfig} Way</span>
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
          <span>Phase: {product.phase}</span>
          <span>Voltage: {product.ratedVoltage}</span>
          <span>Current: {product.ratedCurrent}</span>
          <span>SC: {product.shortCircuitCapacity}</span>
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

export function SwitchGearsCollectionPage() {
  const sgBaseProducts = useMemo(
    () => PRODUCTS.filter((p) => p.collectionCategory === 'Switch Gears'),
    []
  );

  const availableBrands = useMemo(
    () =>
      Array.from(
        new Set(
          sgBaseProducts.map((p) => BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU')
        )
      ),
    [sgBaseProducts]
  );

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedWays, setSelectedWays] = useState([]);
  const [selectedPoles, setSelectedPoles] = useState([]);
  const [selectedPhases, setSelectedPhases] = useState([]);
  const [selectedVoltages, setSelectedVoltages] = useState([]);
  const [selectedCurrents, setSelectedCurrents] = useState([]);
  const [selectedSc, setSelectedSc] = useState([]);

  const [openSections, setOpenSections] = useState({
    brands: true,
    price: true,
    productType: true,
    wayConfig: true,
    poleType: true,
    phase: true,
    ratedVoltage: true,
    ratedCurrent: true,
    shortCircuit: true,
  });

  const [showMoreWays, setShowMoreWays] = useState(false);
  const [showMorePoles, setShowMorePoles] = useState(false);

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

  const filteredSwitchGears = useMemo(() => {
    const minP = priceFrom !== '' ? Number(priceFrom) : null;
    const maxP = priceTo !== '' ? Number(priceTo) : null;

    let list = sgBaseProducts.filter((p) => {
      if (selectedBrands.length) {
        const bName = BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';
        if (!selectedBrands.includes(bName)) return false;
      }
      if (minP !== null && Number.isFinite(minP) && (p.price || 0) < minP) return false;
      if (maxP !== null && Number.isFinite(maxP) && (p.price || 0) > maxP) return false;
      if (selectedTypes.length && !selectedTypes.includes(p.sgProductType)) return false;
      if (selectedWays.length && !selectedWays.includes(p.wayConfig)) return false;
      if (selectedPoles.length && !selectedPoles.includes(p.poleType)) return false;
      if (selectedPhases.length && !selectedPhases.includes(p.phase)) return false;
      if (selectedVoltages.length && !selectedVoltages.includes(p.ratedVoltage)) return false;
      if (selectedCurrents.length && !selectedCurrents.includes(p.ratedCurrent)) return false;
      if (selectedSc.length && !selectedSc.includes(p.shortCircuitCapacity)) return false;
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
    sgBaseProducts,
    selectedBrands,
    priceFrom,
    priceTo,
    selectedTypes,
    selectedWays,
    selectedPoles,
    selectedPhases,
    selectedVoltages,
    selectedCurrents,
    selectedSc,
    sortBy,
  ]);

  const activeChips = [
    ...selectedBrands.map((v) => ({ label: v, clear: () => toggleValue(setSelectedBrands, v) })),
    ...(priceFrom !== '' || priceTo !== ''
      ? [{ label: `Price: ${priceFrom || '0'} – ${priceTo || 'Any'}`, clear: () => { setPriceFrom(''); setPriceTo(''); } }]
      : []),
    ...selectedTypes.map((v) => ({ label: v, clear: () => toggleValue(setSelectedTypes, v) })),
    ...selectedWays.map((v) => ({ label: `${v} Way`, clear: () => toggleValue(setSelectedWays, v) })),
    ...selectedPoles.map((v) => ({ label: v, clear: () => toggleValue(setSelectedPoles, v) })),
    ...selectedPhases.map((v) => ({ label: v, clear: () => toggleValue(setSelectedPhases, v) })),
    ...selectedVoltages.map((v) => ({ label: v, clear: () => toggleValue(setSelectedVoltages, v) })),
    ...selectedCurrents.map((v) => ({ label: v, clear: () => toggleValue(setSelectedCurrents, v) })),
    ...selectedSc.map((v) => ({ label: v, clear: () => toggleValue(setSelectedSc, v) })),
  ];

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setPriceFrom('');
    setPriceTo('');
    setSelectedTypes([]);
    setSelectedWays([]);
    setSelectedPoles([]);
    setSelectedPhases([]);
    setSelectedVoltages([]);
    setSelectedCurrents([]);
    setSelectedSc([]);
    setVisibleCount(12);
  };

  const countFor = (predicate) => sgBaseProducts.filter(predicate).length;
  const displayedItems = filteredSwitchGears.slice(0, visibleCount);
  const visibleWays = showMoreWays ? SWITCHGEAR_WAYS : SWITCHGEAR_WAYS.slice(0, 3);
  const visiblePoles = showMorePoles ? SWITCHGEAR_POLES : SWITCHGEAR_POLES.slice(0, 3);

  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      {/* Promotional Banner */}
      <div className="collection-banner">
        <div className="container collection-banner-inner">
          <div>
            <nav className="breadcrumb" style={{ color: '#CBD5E1', marginBottom: 10 }} aria-label="Breadcrumb">
              <Link to="/" style={{ color: '#E2E8F0' }}>Home</Link>
              <ChevronRight size={14} />
              <span style={{ color: '#FFCF25', fontWeight: 700 }}>Switch Gears Collection</span>
            </nav>
            <h1>Switch Gears &amp; Distribution Boards</h1>
            <p>
              MCBs, MCCBs, RCCBs, Distribution Boards, Phase Selectors, and Modular Switches built
              for reliable circuit protection and industrial safety.
            </p>
          </div>
          <div className="collection-banner-img-wrap">
            <img src="/images/cat-switchgear.jpg" alt="SINDHU Switch Gears Collection" />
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
              <div className="service-benefit-sub">IEC &amp; IS Certified Protection</div>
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
            aria-label="Sort switch gears"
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

          {/* Switch Gears 9-Section Sidebar */}
          <aside className={`filters-sidebar sg-sidebar ${mobileFiltersOpen ? 'open-mobile-drawer' : ''}`}>
            <div className="filters-header">
              <span>Switch Gears Filters</span>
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

            {/* 1. Brands */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('brands')}>
                <span>Brands</span>
                {openSections.brands ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.brands &&
                availableBrands.map((val) => (
                  <label key={val} className="filter-option sg-check-option">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(val)}
                      onChange={() => toggleValue(setSelectedBrands, val)}
                    />
                    <span style={{ flex: 1 }}>{val}</span>
                    <span className="filter-count">
                      ({countFor((p) => (BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU') === val)})
                    </span>
                  </label>
                ))}
            </div>

            {/* 2. Price (From & To Range) */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('price')}>
                <span>Price</span>
                {openSections.price ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.price && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
                  <div>
                    <label htmlFor="sg-price-from" style={{ fontSize: 11.5, color: '#64748B', display: 'block', marginBottom: 4 }}>
                      From
                    </label>
                    <input
                      id="sg-price-from"
                      type="number"
                      min="0"
                      placeholder="0"
                      value={priceFrom}
                      onChange={(e) => setPriceFrom(e.target.value)}
                      className="sg-range-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="sg-price-to" style={{ fontSize: 11.5, color: '#64748B', display: 'block', marginBottom: 4 }}>
                      To
                    </label>
                    <input
                      id="sg-price-to"
                      type="number"
                      min="0"
                      placeholder="10000"
                      value={priceTo}
                      onChange={(e) => setPriceTo(e.target.value)}
                      className="sg-range-input"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Product Type */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('productType')}>
                <span>Product Type</span>
                {openSections.productType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.productType &&
                SWITCHGEAR_PRODUCT_TYPES.map((val) => (
                  <label key={val} className="filter-option sg-check-option">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(val)}
                      onChange={() => toggleValue(setSelectedTypes, val)}
                    />
                    <span style={{ flex: 1 }}>{val}</span>
                    <span className="filter-count">({countFor((p) => p.sgProductType === val)})</span>
                  </label>
                ))}
            </div>

            {/* 4. Way Configuration (with Show More / Show Less) */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('wayConfig')}>
                <span>Way Configuration</span>
                {openSections.wayConfig ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.wayConfig && (
                <>
                  {visibleWays.map((val) => (
                    <label key={val} className="filter-option sg-check-option">
                      <input
                        type="checkbox"
                        checked={selectedWays.includes(val)}
                        onChange={() => toggleValue(setSelectedWays, val)}
                      />
                      <span style={{ flex: 1 }}>{val} Way</span>
                      <span className="filter-count">({countFor((p) => p.wayConfig === val)})</span>
                    </label>
                  ))}
                  <button type="button" className="show-more-btn" onClick={() => setShowMoreWays((v) => !v)}>
                    {showMoreWays ? 'Show Less' : `Show More (${SWITCHGEAR_WAYS.length - 3})`}
                  </button>
                </>
              )}
            </div>

            {/* 5. Pole Type (with Show More / Show Less) */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('poleType')}>
                <span>Pole Type</span>
                {openSections.poleType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.poleType && (
                <>
                  {visiblePoles.map((val) => (
                    <label key={val} className="filter-option sg-check-option">
                      <input
                        type="checkbox"
                        checked={selectedPoles.includes(val)}
                        onChange={() => toggleValue(setSelectedPoles, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.poleType === val)})</span>
                    </label>
                  ))}
                  <button type="button" className="show-more-btn" onClick={() => setShowMorePoles((v) => !v)}>
                    {showMorePoles ? 'Show Less' : `Show More (${SWITCHGEAR_POLES.length - 3})`}
                  </button>
                </>
              )}
            </div>

            {/* 6. Phase */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('phase')}>
                <span>Phase</span>
                {openSections.phase ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.phase &&
                SWITCHGEAR_PHASES.map((val) => (
                  <label key={val} className="filter-option sg-check-option">
                    <input
                      type="checkbox"
                      checked={selectedPhases.includes(val)}
                      onChange={() => toggleValue(setSelectedPhases, val)}
                    />
                    <span style={{ flex: 1 }}>{val}</span>
                    <span className="filter-count">({countFor((p) => p.phase === val)})</span>
                  </label>
                ))}
            </div>

            {/* 7. Rated Voltage */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('ratedVoltage')}>
                <span>Rated Voltage</span>
                {openSections.ratedVoltage ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.ratedVoltage &&
                SWITCHGEAR_VOLTAGES.map((val) => (
                  <label key={val} className="filter-option sg-check-option">
                    <input
                      type="checkbox"
                      checked={selectedVoltages.includes(val)}
                      onChange={() => toggleValue(setSelectedVoltages, val)}
                    />
                    <span style={{ flex: 1 }}>{val}</span>
                    <span className="filter-count">({countFor((p) => p.ratedVoltage === val)})</span>
                  </label>
                ))}
            </div>

            {/* 8. Rated Current */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('ratedCurrent')}>
                <span>Rated Current</span>
                {openSections.ratedCurrent ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.ratedCurrent &&
                SWITCHGEAR_CURRENTS.map((val) => (
                  <label key={val} className="filter-option sg-check-option">
                    <input
                      type="checkbox"
                      checked={selectedCurrents.includes(val)}
                      onChange={() => toggleValue(setSelectedCurrents, val)}
                    />
                    <span style={{ flex: 1 }}>{val}</span>
                    <span className="filter-count">({countFor((p) => p.ratedCurrent === val)})</span>
                  </label>
                ))}
            </div>

            {/* 9. Short-Circuit Withstand Capacity */}
            <div className="filter-group">
              <button type="button" className="filter-group-toggle" onClick={() => toggleSection('shortCircuit')}>
                <span>Short-Circuit Withstand Capacity</span>
                {openSections.shortCircuit ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {openSections.shortCircuit &&
                SWITCHGEAR_SHORT_CIRCUIT.map((val) => (
                  <label key={val} className="filter-option sg-check-option">
                    <input
                      type="checkbox"
                      checked={selectedSc.includes(val)}
                      onChange={() => toggleValue(setSelectedSc, val)}
                    />
                    <span style={{ flex: 1 }}>{val}</span>
                    <span className="filter-count">({countFor((p) => p.shortCircuitCapacity === val)})</span>
                  </label>
                ))}
            </div>
          </aside>

          {/* Right Column */}
          <div>
            <div className="product-toolbar">
              <div className="toolbar-count">
                Showing <strong>{displayedItems.length}</strong> of <strong>{filteredSwitchGears.length}</strong> Switch Gears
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
                  aria-label="Sort switch gears"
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

            {filteredSwitchGears.length === 0 ? (
              <div className="surface-panel" style={{ textAlign: 'center', padding: 48 }}>
                <h3 style={{ color: '#0B356E', marginBottom: 8 }}>No Matching Switch Gears Found</h3>
                <p style={{ margin: '0 0 18px', color: '#475569' }}>
                  Try adjusting your filters or price range to view available products.
                </p>
                <button type="button" className="btn-primary" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className={viewMode === 'list' ? 'collection-list-stack' : `collection-grid cols-${viewCols}`}>
                  {displayedItems.map((sg) => (
                    <SwitchGearCard
                      key={sg.id}
                      product={sg}
                      viewMode={viewMode}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>

                {visibleCount < filteredSwitchGears.length && (
                  <div style={{ textAlign: 'center', marginTop: 28 }}>
                    <button type="button" className="btn-primary" onClick={() => setVisibleCount((c) => c + 12)}>
                      Load More Switch Gears ({filteredSwitchGears.length - visibleCount} remaining)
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
