import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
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
  GOLDMEDAL_SERIES_LIST,
  GOLDMEDAL_SWITCH_TYPES,
  GOLDMEDAL_MODULE_SIZES,
} from '../data/catalogue';
import { CatalogProductCard } from '../components/CatalogProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

export function SwitchGearsCollectionPage() {
  const sgBaseProducts = useMemo(
    () => PRODUCTS.filter((p) => p.collectionCategory === 'Switch Gears'),
    []
  );

  const availableBrands = useMemo(
    () =>
      Array.from(
        new Set(
          sgBaseProducts
            .map((p) => BRANDS.find((b) => b.id === p.brandId)?.name)
            .filter(Boolean)
        )
      ),
    [sgBaseProducts]
  );

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedWays, setSelectedWays] = useState([]);
  const [selectedPoles, setSelectedPoles] = useState([]);
  const [selectedPhases, setSelectedPhases] = useState([]);
  const [selectedVoltages, setSelectedVoltages] = useState([]);
  const [selectedCurrents, setSelectedCurrents] = useState([]);
  const [selectedSc, setSelectedSc] = useState([]);
  const [selectedSeries, setSelectedSeries] = useState([]);
  const [selectedSwitchTypes, setSelectedSwitchTypes] = useState([]);
  const [selectedModules, setSelectedModules] = useState([]);

  const [openSections, setOpenSections] = useState({
    brands: true,
    series: true,
    switchType: true,
    moduleSize: true,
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
  const [showMoreSeries, setShowMoreSeries] = useState(false);
  const [showMoreModules, setShowMoreModules] = useState(false);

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
    let list = sgBaseProducts.filter((p) => {
      if (selectedBrands.length) {
        const bName = BRANDS.find((b) => b.id === p.brandId)?.name || null;
        if (!bName || !selectedBrands.includes(bName)) return false;
      }
      if (selectedTypes.length && !selectedTypes.includes(p.sgProductType)) return false;
      if (selectedWays.length && !selectedWays.includes(p.wayConfig)) return false;
      if (selectedPoles.length && !selectedPoles.includes(p.poleType)) return false;
      if (selectedPhases.length && !selectedPhases.includes(p.phase)) return false;
      if (selectedVoltages.length && !selectedVoltages.includes(p.ratedVoltage)) return false;
      if (selectedCurrents.length && !selectedCurrents.includes(p.ratedCurrent)) return false;
      if (selectedSc.length && !selectedSc.includes(p.shortCircuitCapacity)) return false;
      if (selectedSeries.length && !selectedSeries.includes(p.seriesName)) return false;
      if (selectedSwitchTypes.length && !selectedSwitchTypes.includes(p.switchProductType)) return false;
      if (selectedModules.length && !selectedModules.includes(p.moduleSize)) return false;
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
    selectedTypes,
    selectedWays,
    selectedPoles,
    selectedPhases,
    selectedVoltages,
    selectedCurrents,
    selectedSc,
    selectedSeries,
    selectedSwitchTypes,
    selectedModules,
    sortBy,
  ]);

  const activeChips = [
    ...selectedBrands.map((v) => ({ label: v, clear: () => toggleValue(setSelectedBrands, v) })),
    ...selectedSeries.map((v) => ({ label: v, clear: () => toggleValue(setSelectedSeries, v) })),
    ...selectedSwitchTypes.map((v) => ({ label: v, clear: () => toggleValue(setSelectedSwitchTypes, v) })),
    ...selectedModules.map((v) => ({ label: `Module: ${v}`, clear: () => toggleValue(setSelectedModules, v) })),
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
    setSelectedSeries([]);
    setSelectedSwitchTypes([]);
    setSelectedModules([]);
    setSelectedTypes([]);
    setSelectedWays([]);
    setSelectedPoles([]);
    setSelectedPhases([]);
    setSelectedVoltages([]);
    setSelectedCurrents([]);
    setSelectedSc([]);
    setVisibleCount(12);
  };

  const getBrandName = (p) => BRANDS.find((b) => b.id === p.brandId)?.name || null;

  const companyScopedSg = useMemo(() => {
    if (!selectedBrands.length) return sgBaseProducts;
    return sgBaseProducts.filter((p) => selectedBrands.includes(getBrandName(p)));
  }, [sgBaseProducts, selectedBrands]);

  const countFor = (predicate) => companyScopedSg.filter(predicate).length;
  const brandCountFor = (brandName) => sgBaseProducts.filter((p) => getBrandName(p) === brandName).length;

  const availableSeries = GOLDMEDAL_SERIES_LIST.filter((val) => countFor((p) => p.seriesName === val) > 0);
  const availableSwitchTypes = GOLDMEDAL_SWITCH_TYPES.filter((val) => countFor((p) => p.switchProductType === val) > 0);
  const availableModules = GOLDMEDAL_MODULE_SIZES.filter((val) => countFor((p) => p.moduleSize === val) > 0);

  const availableTypes = SWITCHGEAR_PRODUCT_TYPES.filter((val) => countFor((p) => p.sgProductType === val) > 0);
  const availableWays = SWITCHGEAR_WAYS.filter((val) => countFor((p) => p.wayConfig === val) > 0);
  const availablePoles = SWITCHGEAR_POLES.filter((val) => countFor((p) => p.poleType === val) > 0);
  const availablePhases = SWITCHGEAR_PHASES.filter((val) => countFor((p) => p.phase === val) > 0);
  const availableVoltages = SWITCHGEAR_VOLTAGES.filter((val) => countFor((p) => p.ratedVoltage === val) > 0);
  const availableCurrents = SWITCHGEAR_CURRENTS.filter((val) => countFor((p) => p.ratedCurrent === val) > 0);
  const availableSc = SWITCHGEAR_SHORT_CIRCUIT.filter((val) => countFor((p) => p.shortCircuitCapacity === val) > 0);

  const displayedItems = filteredSwitchGears.slice(0, visibleCount);
  const visibleWays = showMoreWays ? availableWays : availableWays.slice(0, 3);
  const visiblePoles = showMorePoles ? availablePoles : availablePoles.slice(0, 3);
  const visibleSeries = showMoreSeries ? availableSeries : availableSeries.slice(0, 5);
  const visibleModules = showMoreModules ? availableModules : availableModules.slice(0, 6);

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
            <img src="/images/cat-switchgear.webp" alt="SINDHU Switch Gears Collection" />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Service Benefits (3 Cards) */}
        <div className="service-benefits-grid">
          <div className="service-benefit-card">
            <Truck size={24} className="service-benefit-icon" />
            <div>
              <div className="service-benefit-title">Free Delivery (&le; 100 km)</div>
              <div className="service-benefit-sub">Within 100 km of Khammam; transport charges after 100 km</div>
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
            {availableBrands.length > 0 && (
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
                      <span className="filter-count">({brandCountFor(val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* 2. Product Type */}
            {availableTypes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('productType')}>
                  <span>Product Type</span>
                  {openSections.productType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.productType &&
                  availableTypes.map((val) => (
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
            )}

            {/* Goldmedal Switch & Plate Type */}
            {availableSwitchTypes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('switchType')}>
                  <span>Switches &amp; Plates Type</span>
                  {openSections.switchType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.switchType &&
                  availableSwitchTypes.map((val) => (
                    <label key={val} className="filter-option sg-check-option">
                      <input
                        type="checkbox"
                        checked={selectedSwitchTypes.includes(val)}
                        onChange={() => toggleValue(setSelectedSwitchTypes, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.switchProductType === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Goldmedal Range / Series */}
            {availableSeries.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('series')}>
                  <span>Curve &amp; Air Series</span>
                  {openSections.series ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.series && (
                  <>
                    {visibleSeries.map((val) => (
                      <label key={val} className="filter-option sg-check-option">
                        <input
                          type="checkbox"
                          checked={selectedSeries.includes(val)}
                          onChange={() => toggleValue(setSelectedSeries, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({countFor((p) => p.seriesName === val)})</span>
                      </label>
                    ))}
                    {availableSeries.length > 5 && (
                      <button type="button" className="show-more-btn" onClick={() => setShowMoreSeries((v) => !v)}>
                        {showMoreSeries ? 'Show Less' : `Show More (${availableSeries.length - 5})`}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Module Size (1M - 24M) */}
            {availableModules.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('moduleSize')}>
                  <span>Module Size</span>
                  {openSections.moduleSize ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.moduleSize && (
                  <>
                    {visibleModules.map((val) => (
                      <label key={val} className="filter-option sg-check-option">
                        <input
                          type="checkbox"
                          checked={selectedModules.includes(val)}
                          onChange={() => toggleValue(setSelectedModules, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({countFor((p) => p.moduleSize === val)})</span>
                      </label>
                    ))}
                    {availableModules.length > 6 && (
                      <button type="button" className="show-more-btn" onClick={() => setShowMoreModules((v) => !v)}>
                        {showMoreModules ? 'Show Less' : `Show More (${availableModules.length - 6})`}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {/* 3. Way Configuration (with Show More / Show Less) */}
            {availableWays.length > 0 && (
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
                    {availableWays.length > 3 && (
                      <button type="button" className="show-more-btn" onClick={() => setShowMoreWays((v) => !v)}>
                        {showMoreWays ? 'Show Less' : `Show More (${availableWays.length - 3})`}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {/* 4. Pole Type (with Show More / Show Less) */}
            {availablePoles.length > 0 && (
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
                    {availablePoles.length > 3 && (
                      <button type="button" className="show-more-btn" onClick={() => setShowMorePoles((v) => !v)}>
                        {showMorePoles ? 'Show Less' : `Show More (${availablePoles.length - 3})`}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {/* 5. Phase */}
            {availablePhases.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('phase')}>
                  <span>Phase</span>
                  {openSections.phase ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.phase &&
                  availablePhases.map((val) => (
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
            )}

            {/* 6. Rated Voltage */}
            {availableVoltages.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('ratedVoltage')}>
                  <span>Rated Voltage</span>
                  {openSections.ratedVoltage ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.ratedVoltage &&
                  availableVoltages.map((val) => (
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
            )}

            {/* 7. Rated Current */}
            {availableCurrents.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('ratedCurrent')}>
                  <span>Rated Current</span>
                  {openSections.ratedCurrent ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.ratedCurrent &&
                  availableCurrents.map((val) => (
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
            )}

            {/* 8. Short-Circuit Withstand Capacity */}
            {availableSc.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('shortCircuit')}>
                  <span>Short-Circuit Withstand Capacity</span>
                  {openSections.shortCircuit ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.shortCircuit &&
                  availableSc.map((val) => (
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
            )}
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
                  Try adjusting your filters to view available products.
                </p>
                <button type="button" className="btn-primary" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className={viewMode === 'list' ? 'collection-list-stack' : `collection-grid cols-${viewCols}`}>
                  {displayedItems.map((sg, idx) => (
                    <CatalogProductCard
                      key={sg.id}
                      product={sg}
                      viewMode={viewMode}
                      cardIdx={idx}
                      eyebrow={
                        sg.brandId === 'goldmedal'
                          ? `${sg.seriesName}${sg.moduleSize ? ` • ${sg.moduleSize}` : ''}`
                          : `${sg.poleType} • ${sg.wayConfig} Way`
                      }
                      fallbackImg="/images/cat-switchgear.webp"
                      specRows={(specs, prod) =>
                        prod.brandId === 'goldmedal'
                          ? [
                              prod.specLine && `Spec: ${prod.specLine}`,
                              prod.moduleSize && `Module: ${prod.moduleSize}`,
                              prod.ratedVoltage && `Voltage: ${prod.ratedVoltage}`,
                              specs.modelNumber && `Model: ${specs.modelNumber}`,
                            ].filter(Boolean)
                          : [
                              prod.phase && `Phase: ${prod.phase}`,
                              prod.ratedVoltage && `Voltage: ${prod.ratedVoltage}`,
                              (specs.ampereRating || prod.ratedCurrent) &&
                                `Current: ${specs.ampereRating || prod.ratedCurrent}`,
                              (specs.poles || prod.poles) && `Poles: ${specs.poles || prod.poles}`,
                              prod.shortCircuitCapacity && `SC: ${prod.shortCircuitCapacity}`,
                              specs.modelNumber && `Model: ${specs.modelNumber}`,
                            ].filter(Boolean)
                      }
                      onQuickView={(prod, sel) =>
                        setQuickViewProduct(
                          sel && Object.keys(sel).length > 0 ? { ...prod, _presetSelections: sel } : prod
                        )
                      }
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
