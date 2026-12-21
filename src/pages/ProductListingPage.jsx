import React, { useMemo, useState, useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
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
  CATEGORIES,
  PRODUCTS,
  BRANDS,
  findCategoryById,
  productMatchesCategory,
  GOLDMEDAL_SERIES_LIST,
  GOLDMEDAL_SWITCH_TYPES,
  GOLDMEDAL_MODULE_SIZES,
} from '../data/catalogue';
import { CatalogProductCard } from '../components/CatalogProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

const FILTER_OPTIONS = {
  color: ['Black', 'Blue', 'Gray', 'Green', 'Grey', 'Red', 'White', 'Yellow'],
  category: ['Fans', 'Lights', 'Home Wires', 'Switch Gears', 'Water Heater'],
  cableSize: ['0.50 SQMM', '0.75 SQMM', '1.00 SQMM', '1.50 SQMM', '2.50 SQMM', '4.00 SQMM', '6.00 SQMM', '10.00 SQMM', '16.00 SQMM'],
  cableLength: ['45 MTR', '90 MTR', '180 MTR', '200 MTR', '300 MTR'],
  productType: ['Banfire HFFR', 'Conflame FR-LSH', 'Conflame Green+', 'Homecab-FR', 'Fire Zero+', 'Eco Green+', 'Fire Zero', 'Eco Green'],
};

const matchesColorOption = (p, val) =>
  Array.isArray(p.availableColors) ? p.availableColors.includes(val) : p.color === val;

const matchesSizeOption = (p, val) =>
  Array.isArray(p.availableSizes) ? p.availableSizes.includes(val) : p.cableSize === val;

const COLOR_SWATCHES = {
  Black: '#111827',
  Blue: '#2563EB',
  Gray: '#6B7280',
  Green: '#16A34A',
  Grey: '#9CA3AF',
  Red: '#DC2626',
  White: '#F8FAFC',
  Yellow: '#FACC15',
};

const CATEGORY_BANNER_IMG = {
  Fans: '/images/cat-fans.webp',
  Lights: '/images/cat-led.webp',
  'Home Wires': '/images/cat-wires.webp',
  'Switch Gears': '/images/cat-switchgear.webp',
  'Water Heater': '/images/cat-appliances.webp',
};

export function ProductListingPage({ forcedCategoryId = null }) {
  const { categoryId, subcategoryId } = useParams();
  const [searchParams] = useSearchParams();

  const urlCat = searchParams.get('category');
  const urlType = searchParams.get('type');
  const urlLength = searchParams.get('length');
  const urlSize = searchParams.get('size');

  const activeCategoryId = categoryId || forcedCategoryId;
  const routeCategory = findCategoryById(activeCategoryId);
  const routeSubcategory =
    routeCategory && subcategoryId
      ? routeCategory.subcategories.find((s) => s.id === subcategoryId)
      : null;

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(urlCat ? [urlCat] : []);
  const [selectedSizes, setSelectedSizes] = useState(urlSize ? [urlSize] : []);
  const [selectedLengths, setSelectedLengths] = useState(urlLength ? [urlLength] : []);
  const [selectedTypes, setSelectedTypes] = useState(urlType ? [urlType] : []);
  const [selectedSeries, setSelectedSeries] = useState([]);
  const [selectedSwitchTypes, setSelectedSwitchTypes] = useState([]);
  const [selectedModules, setSelectedModules] = useState([]);

  useEffect(() => {
    setSelectedCategories(urlCat ? [urlCat] : []);
    setSelectedTypes(urlType ? [urlType] : []);
    setSelectedLengths(urlLength ? [urlLength] : []);
    setSelectedSizes(urlSize ? [urlSize] : []);
  }, [urlCat, urlType, urlLength, urlSize]);

  const [openSections, setOpenSections] = useState({
    brands: true,
    color: true,
    category: true,
    cableSize: true,
    cableLength: true,
    productType: true,
    series: true,
    switchType: true,
    moduleSize: true,
  });

  const [viewCols, setViewCols] = useState(3);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleValue = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
    setVisibleCount(12);
  };

  const scopedBaseProducts = useMemo(() => {
    if (routeSubcategory && routeCategory) {
      const subMatches = PRODUCTS.filter(
        (p) => productMatchesCategory(p, routeCategory.id) && p.subcategoryId === routeSubcategory.id
      );
      if (subMatches.length > 0) return subMatches;
      return PRODUCTS.filter((p) => productMatchesCategory(p, routeCategory.id));
    }
    if (routeCategory) {
      return PRODUCTS.filter((p) => productMatchesCategory(p, routeCategory.id));
    }
    return PRODUCTS;
  }, [routeCategory, routeSubcategory]);

  const filteredProducts = useMemo(() => {
    let list = scopedBaseProducts.filter((p) => {
      if (selectedBrands.length) {
        const bName = BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';
        if (!selectedBrands.includes(bName)) return false;
      }
      if (selectedColors.length && !selectedColors.some((val) => matchesColorOption(p, val))) return false;
      if (selectedCategories.length && !selectedCategories.includes(p.collectionCategory)) return false;
      if (selectedSizes.length && !selectedSizes.some((val) => matchesSizeOption(p, val))) return false;
      if (selectedLengths.length && !selectedLengths.includes(p.cableLength)) return false;
      if (selectedTypes.length && !selectedTypes.includes(p.wireType)) return false;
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
    scopedBaseProducts,
    selectedBrands,
    selectedColors,
    selectedCategories,
    selectedSizes,
    selectedLengths,
    selectedTypes,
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
    ...selectedColors.map((v) => ({ label: `Color: ${v}`, clear: () => toggleValue(setSelectedColors, v) })),
    ...selectedCategories.map((v) => ({ label: v, clear: () => toggleValue(setSelectedCategories, v) })),
    ...selectedSizes.map((v) => ({ label: v, clear: () => toggleValue(setSelectedSizes, v) })),
    ...selectedLengths.map((v) => ({ label: v, clear: () => toggleValue(setSelectedLengths, v) })),
    ...selectedTypes.map((v) => ({ label: v, clear: () => toggleValue(setSelectedTypes, v) })),
  ];

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedSeries([]);
    setSelectedSwitchTypes([]);
    setSelectedModules([]);
    setSelectedColors([]);
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedLengths([]);
    setSelectedTypes([]);
    setVisibleCount(12);
  };

  const getBrandName = (p) => BRANDS.find((b) => b.id === p.brandId)?.name || 'SINDHU';

  const categoryScopedProducts = useMemo(() => {
    if (!selectedCategories.length) return scopedBaseProducts;
    return scopedBaseProducts.filter((p) => selectedCategories.includes(p.collectionCategory));
  }, [scopedBaseProducts, selectedCategories]);

  const availableBrands = useMemo(
    () =>
      Array.from(new Set(categoryScopedProducts.map(getBrandName))).sort((a, b) => {
        if (a === 'SINDHU') return 1;
        if (b === 'SINDHU') return -1;
        return a.localeCompare(b);
      }),
    [categoryScopedProducts]
  );

  const companyScopedProducts = useMemo(() => {
    if (!selectedBrands.length) return categoryScopedProducts;
    return categoryScopedProducts.filter((p) => selectedBrands.includes(getBrandName(p)));
  }, [categoryScopedProducts, selectedBrands]);

  const countFor = (predicate) => companyScopedProducts.filter(predicate).length;
  const brandCountFor = (brandName) => categoryScopedProducts.filter((p) => getBrandName(p) === brandName).length;
  const categoryCountFor = (cat) => scopedBaseProducts.filter((p) => p.collectionCategory === cat).length;

  const availableCategories = FILTER_OPTIONS.category.filter((val) => categoryCountFor(val) > 0);
  const availableColors = FILTER_OPTIONS.color.filter((val) => countFor((p) => matchesColorOption(p, val)) > 0);
  const availableSizes = FILTER_OPTIONS.cableSize.filter((val) => countFor((p) => matchesSizeOption(p, val)) > 0);
  const availableLengths = FILTER_OPTIONS.cableLength.filter((val) => countFor((p) => p.cableLength === val) > 0);
  const availableTypes = FILTER_OPTIONS.productType.filter((val) => countFor((p) => p.wireType === val) > 0);
  const availableSeries = GOLDMEDAL_SERIES_LIST.filter((val) => countFor((p) => p.seriesName === val) > 0);
  const availableSwitchTypes = GOLDMEDAL_SWITCH_TYPES.filter((val) => countFor((p) => p.switchProductType === val) > 0);
  const availableModules = GOLDMEDAL_MODULE_SIZES.filter((val) => countFor((p) => p.moduleSize === val) > 0);

  const bannerTitle =
    routeSubcategory?.name ||
    routeCategory?.name ||
    (selectedCategories.length === 1 ? selectedCategories[0] : 'All Products & Categories');
  const bannerImage =
    routeCategory?.image ||
    CATEGORY_BANNER_IMG[selectedCategories[0]] ||
    '/images/cat-wires.webp';

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      {/* 2. Dark Navy-Blue Collection Banner */}
      <div className="collection-banner">
        <div className="container collection-banner-inner">
          <div>
            <nav className="breadcrumb" style={{ color: '#CBD5E1', marginBottom: 10 }} aria-label="Breadcrumb">
              <Link to="/" style={{ color: '#E2E8F0' }}>Home</Link>
              <ChevronRight size={14} />
              {routeCategory ? (
                <>
                  <Link to={`/categories/${routeCategory.id}`} style={{ color: '#E2E8F0' }}>
                    {routeCategory.name}
                  </Link>
                  {routeSubcategory && (
                    <>
                      <ChevronRight size={14} />
                      <span style={{ color: '#FFCF25', fontWeight: 700 }}>{routeSubcategory.name}</span>
                    </>
                  )}
                </>
              ) : (
                <span style={{ color: '#FFCF25', fontWeight: 700 }}>{bannerTitle}</span>
              )}
            </nav>
            <h1>{bannerTitle}</h1>
            <p>
              Explore certified electrical products engineered for residential, commercial, and
              industrial reliability.
            </p>
          </div>
          <div className="collection-banner-img-wrap">
            <img src={bannerImage} alt={bannerTitle} />
          </div>
        </div>
      </div>

      <div className="container">
        {/* 3. Service Benefits (3 Cards — Pan India Delivery Removed) */}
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
              <div className="service-benefit-sub">Manufacturer-backed assurance</div>
            </div>
          </div>
        </div>

        {/* Mobile Filter + Sort Controls */}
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
            aria-label="Sort products"
            style={{
              flex: 1,
              padding: '9px 12px',
              borderRadius: 8,
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
              fontSize: 13.5,
            }}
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
          {/* Mobile Backdrop for Slide-Out Filter Drawer */}
          {mobileFiltersOpen && (
            <div
              className="filter-drawer-backdrop"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* 5. Advanced Filter Sidebar */}
          <aside className={`filters-sidebar ${mobileFiltersOpen ? 'open-mobile-drawer' : ''}`}>
            <div className="filters-header">
              <span>Filters</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#DC2626',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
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
                  availableBrands.map((val) => {
                    const cnt = brandCountFor(val);
                    return (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(val)}
                          onChange={() => toggleValue(setSelectedBrands, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({cnt})</span>
                      </label>
                    );
                  })}
              </div>
            )}

            {/* Color */}
            {availableColors.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('color')}>
                  <span>Color</span>
                  {openSections.color ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.color &&
                  availableColors.map((val) => {
                    const cnt = countFor((p) => matchesColorOption(p, val));
                    return (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedColors.includes(val)}
                          onChange={() => toggleValue(setSelectedColors, val)}
                        />
                        <span
                          className="color-dot"
                          style={{ background: COLOR_SWATCHES[val] || '#CBD5E1' }}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({cnt})</span>
                      </label>
                    );
                  })}
              </div>
            )}

            {/* Product Category */}
            {!routeCategory && availableCategories.length > 1 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('category')}>
                  <span>Product Category</span>
                  {openSections.category ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.category &&
                  availableCategories.map((val) => {
                    const cnt = categoryCountFor(val);
                    return (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(val)}
                          onChange={() => toggleValue(setSelectedCategories, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({cnt})</span>
                      </label>
                    );
                  })}
              </div>
            )}

            {/* Cable Size */}
            {availableSizes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('cableSize')}>
                  <span>Cable Size</span>
                  {openSections.cableSize ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.cableSize &&
                  availableSizes.map((val) => {
                    const cnt = countFor((p) => matchesSizeOption(p, val));
                    return (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedSizes.includes(val)}
                          onChange={() => toggleValue(setSelectedSizes, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({cnt})</span>
                      </label>
                    );
                  })}
              </div>
            )}

            {/* Cable Length */}
            {availableLengths.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('cableLength')}>
                  <span>Cable Length</span>
                  {openSections.cableLength ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.cableLength &&
                  availableLengths.map((val) => {
                    const cnt = countFor((p) => p.cableLength === val);
                    return (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedLengths.includes(val)}
                          onChange={() => toggleValue(setSelectedLengths, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({cnt})</span>
                      </label>
                    );
                  })}
              </div>
            )}

            {/* Product Type */}
            {availableTypes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('productType')}>
                  <span>Product Type</span>
                  {openSections.productType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.productType &&
                  availableTypes.map((val) => {
                    const cnt = countFor((p) => p.wireType === val);
                    return (
                      <label key={val} className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(val)}
                          onChange={() => toggleValue(setSelectedTypes, val)}
                        />
                        <span style={{ flex: 1 }}>{val}</span>
                        <span className="filter-count">({cnt})</span>
                      </label>
                    );
                  })}
              </div>
            )}

            {/* Switches & Plates Type */}
            {availableSwitchTypes.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('switchType')}>
                  <span>Switches &amp; Plates Type</span>
                  {openSections.switchType ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.switchType &&
                  availableSwitchTypes.map((val) => (
                    <label key={val} className="filter-option">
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

            {/* Series */}
            {availableSeries.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('series')}>
                  <span>Series</span>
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
                      <span className="filter-count">({countFor((p) => p.seriesName === val)})</span>
                    </label>
                  ))}
              </div>
            )}

            {/* Module Size */}
            {availableModules.length > 0 && (
              <div className="filter-group">
                <button type="button" className="filter-group-toggle" onClick={() => toggleSection('moduleSize')}>
                  <span>Module Size</span>
                  {openSections.moduleSize ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {openSections.moduleSize &&
                  availableModules.map((val) => (
                    <label key={val} className="filter-option">
                      <input
                        type="checkbox"
                        checked={selectedModules.includes(val)}
                        onChange={() => toggleValue(setSelectedModules, val)}
                      />
                      <span style={{ flex: 1 }}>{val}</span>
                      <span className="filter-count">({countFor((p) => p.moduleSize === val)})</span>
                    </label>
                  ))}
              </div>
            )}
          </aside>

          {/* Right Column: Toolbar, Chips, Grid/List, Load More */}
          <div>
            {/* 4. Product Toolbar */}
            <div className="product-toolbar">
              <div className="toolbar-count">
                Showing <strong>{displayedProducts.length}</strong> of{' '}
                <strong>{filteredProducts.length}</strong> Products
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
                      title={`${cols} Columns`}
                    >
                      <LayoutGrid size={14} />
                      <span>{cols}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                    title="List View"
                  >
                    <List size={14} />
                    <span>List</span>
                  </button>
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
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

            {/* Selected Filter Indicators */}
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

            {/* 6. Product Grid / List */}
            {filteredProducts.length === 0 ? (
              <div className="surface-panel" style={{ textAlign: 'center', padding: 48 }}>
                <h3 style={{ color: '#0B356E', marginBottom: 8 }}>No Matching Products Found</h3>
                <p style={{ margin: '0 0 18px', color: '#475569' }}>
                  Try removing one or more filters to view available products.
                </p>
                <button type="button" className="btn-primary" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div
                  className={
                    viewMode === 'list'
                      ? 'collection-list-stack'
                      : `collection-grid cols-${viewCols}`
                  }
                >
                  {displayedProducts.map((product, idx) => (
                    <CatalogProductCard
                      key={product.id}
                      product={product}
                      viewMode={viewMode}
                      cardIdx={idx}
                      specRows={(specs, prod) =>
                        prod.brandId === 'goldmedal'
                          ? [
                              prod.seriesName && `Series: ${prod.seriesName}`,
                              prod.specLine && `Spec: ${prod.specLine}`,
                              prod.moduleSize && `Module: ${prod.moduleSize}`,
                              specs.modelNumber && `Model: ${specs.modelNumber}`,
                            ].filter(Boolean)
                          : [
                              (specs.wireSize || prod.cableSize) &&
                                `Size: ${specs.wireSize || prod.cableSize}`,
                              (specs.length || prod.cableLength) &&
                                `Length: ${specs.length || prod.cableLength}`,
                              (specs.color || prod.color) && `Color: ${specs.color || prod.color}`,
                              !(specs.wireSize || prod.cableSize) &&
                                (specs.wattage || prod.wattageOptions) &&
                                `${specs.wattage || prod.wattageOptions}`,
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

                {visibleCount < filteredProducts.length && (
                  <div style={{ textAlign: 'center', marginTop: 28 }}>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => setVisibleCount((c) => c + 12)}
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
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
