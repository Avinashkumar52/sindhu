import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, ArrowUpDown, Scale, Check, ShoppingCart } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';

export function ProductListingPage() {
  const { categoryId, subcategoryId } = useParams();
  const category = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[1];
  const subcategory =
    category.subcategories.find((s) => s.id === subcategoryId) || category.subcategories[0];

  const baseProducts = useMemo(() => {
    const subMatches = PRODUCTS.filter(
      (p) => p.categoryId === category.id && p.subcategoryId === subcategory.id
    );
    if (subMatches.length > 0) return subMatches;
    return PRODUCTS.filter((p) => p.categoryId === category.id);
  }, [category.id, subcategory.id]);

  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedWattages, setSelectedWattages] = useState([]);
  const [selectedShapes, setSelectedShapes] = useState([]);
  const [selectedMountings, setSelectedMountings] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { compareIds, toggleCompare } = useCompare();
  const { rfqItems, addRfqItem } = useRfq();

  const uniqueValues = (key) => [...new Set(baseProducts.map((p) => p[key]).filter(Boolean))];
  const typeOptions = uniqueValues('productType');
  const wattageOptions = uniqueValues('wattage');
  const shapeOptions = uniqueValues('shape');
  const mountingOptions = uniqueValues('mountingType');

  const toggleFilter = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const filteredProducts = useMemo(() => {
    let list = baseProducts.filter((p) => {
      if (selectedTypes.length && !selectedTypes.includes(p.productType)) return false;
      if (selectedWattages.length && !selectedWattages.includes(p.wattage)) return false;
      if (selectedShapes.length && !selectedShapes.includes(p.shape)) return false;
      if (selectedMountings.length && !selectedMountings.includes(p.mountingType)) return false;
      return true;
    });

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [baseProducts, selectedTypes, selectedWattages, selectedShapes, selectedMountings, sortBy]);

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedWattages([]);
    setSelectedShapes([]);
    setSelectedMountings([]);
  };

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/categories/${category.id}`}>{category.name}</Link>
          <ChevronRight size={14} />
          <span className="current">{subcategory.name}</span>
        </nav>

        <div className="mobile-filter-bar">
          <button
            type="button"
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center', background: '#FFFFFF', color: '#0B356E', border: '1px solid #CBD5E1' }}
            onClick={() => setMobileFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center', background: '#FFFFFF', color: '#0B356E', border: '1px solid #CBD5E1' }}
            onClick={() => setSortBy((prev) => (prev === 'name-asc' ? 'default' : 'name-asc'))}
          >
            <ArrowUpDown size={16} />
            <span>Sort</span>
          </button>
        </div>

        <div className="listing-layout">
          <aside className={`filters-sidebar ${mobileFiltersOpen ? 'open-mobile' : ''}`}>
            <div className="filters-header">
              <span>Filters</span>
              <button
                type="button"
                onClick={clearFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0D3B7A',
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Reset
              </button>
            </div>

            {typeOptions.length > 0 && (
              <div className="filter-group">
                <div className="filter-group-title">Product Type</div>
                {typeOptions.map((val) => (
                  <label key={val} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(val)}
                      onChange={() => toggleFilter(setSelectedTypes, val)}
                    />
                    <span>{val}</span>
                  </label>
                ))}
              </div>
            )}

            {wattageOptions.length > 0 && (
              <div className="filter-group">
                <div className="filter-group-title">Wattage / Rating</div>
                {wattageOptions.map((val) => (
                  <label key={val} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedWattages.includes(val)}
                      onChange={() => toggleFilter(setSelectedWattages, val)}
                    />
                    <span>{val}</span>
                  </label>
                ))}
              </div>
            )}

            {shapeOptions.length > 0 && (
              <div className="filter-group">
                <div className="filter-group-title">Shape / Size</div>
                {shapeOptions.map((val) => (
                  <label key={val} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedShapes.includes(val)}
                      onChange={() => toggleFilter(setSelectedShapes, val)}
                    />
                    <span>{val}</span>
                  </label>
                ))}
              </div>
            )}

            {mountingOptions.length > 0 && (
              <div className="filter-group">
                <div className="filter-group-title">Mounting</div>
                {mountingOptions.map((val) => (
                  <label key={val} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedMountings.includes(val)}
                      onChange={() => toggleFilter(setSelectedMountings, val)}
                    />
                    <span>{val}</span>
                  </label>
                ))}
              </div>
            )}
          </aside>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
              <h1 className="page-title" style={{ margin: 0 }}>
                {subcategory.name}{' '}
                <span style={{ fontSize: 16, fontWeight: 500, color: '#64748B' }}>
                  ({filteredProducts.length} Products)
                </span>
              </h1>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  fontSize: 13.5,
                  color: '#0F172A',
                }}
              >
                <option value="default">Sort: Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="surface-panel" style={{ textAlign: 'center', padding: 40 }}>
                <p style={{ margin: '0 0 12px', color: '#475569' }}>
                  No products match the selected filters.
                </p>
                <button type="button" className="btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="cards-grid-3">
                {filteredProducts.map((product) => {
                  const isCompared = compareIds.includes(product.id);
                  const inRfq = rfqItems.some((i) => i.product.id === product.id);
                  return (
                    <div key={product.id} className="catalogue-card" style={{ justifyContent: 'space-between', gap: 10 }}>
                      <Link to={`/product/${product.id}`} style={{ width: '100%' }}>
                        <img src={product.image} alt={product.name} className="catalogue-card-img" />
                        <div className="catalogue-card-title">{product.name}</div>
                        <div className="catalogue-card-meta">{product.wattageOptions}</div>
                      </Link>
                      <div style={{ display: 'flex', gap: 6, width: '100%', marginTop: 4 }}>
                        <button
                          type="button"
                          className={`btn-outline ${isCompared ? 'active' : ''}`}
                          onClick={() => toggleCompare(product.id)}
                          style={{ flex: 1, justifyContent: 'center', padding: '7px 8px', fontSize: 12 }}
                        >
                          {isCompared ? <Check size={13} /> : <Scale size={13} />}
                          <span>{isCompared ? 'Compared' : 'Compare'}</span>
                        </button>
                        <button
                          type="button"
                          className={`btn-outline ${inRfq ? 'active' : ''}`}
                          onClick={() => addRfqItem(product.id, 1)}
                          style={{ flex: 1, justifyContent: 'center', padding: '7px 8px', fontSize: 12 }}
                        >
                          <ShoppingCart size={13} />
                          <span>{inRfq ? '+1 Cart' : 'Add to Cart'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
