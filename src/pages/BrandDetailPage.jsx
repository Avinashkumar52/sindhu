import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  LayoutGrid,
  List,
} from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS, findCategoryById, productMatchesCategory } from '../data/catalogue';
import { CatalogProductCard } from '../components/CatalogProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

export function BrandDetailPage() {
  const { brandId } = useParams();
  const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];

  const [selectedCat, setSelectedCat] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewCols, setViewCols] = useState(3);
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(12);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setSelectedCat('all');
    setVisibleCount(12);
  }, [brandId]);

  const brandProducts = useMemo(
    () => PRODUCTS.filter((p) => p.brandId === brand.id),
    [brand.id]
  );

  const brandCategories = useMemo(
    () =>
      CATEGORIES.filter((c) => brandProducts.some((p) => productMatchesCategory(p, c.id))).map((c) => ({
        ...c,
        count: brandProducts.filter((p) => productMatchesCategory(p, c.id)).length,
      })),
    [brandProducts]
  );

  const filteredProducts = useMemo(() => {
    let list =
      selectedCat === 'all'
        ? brandProducts
        : brandProducts.filter((p) => productMatchesCategory(p, selectedCat));

    if (sortBy === 'best-selling') {
      list = [...list].sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    } else if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'za') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [brandProducts, selectedCat, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/brands">Brands</Link>
          <ChevronRight size={14} />
          <span className="current">{brand.name}</span>
        </nav>

        <div className="category-hero" style={{ marginBottom: 24 }}>
          <div className="category-hero-text">
            <h1>{brand.name}</h1>
            <p>{brand.description}</p>
          </div>
          <div
            style={{
              background: '#FFFFFF',
              padding: '16px 28px',
              borderRadius: 12,
              boxShadow: '0 4px 14px rgba(13,59,122,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 180,
              minHeight: 74,
            }}
          >
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.name}
                style={{ maxHeight: 54, maxWidth: 190, width: 'auto', height: 'auto', objectFit: 'contain' }}
              />
            ) : (
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: 24,
                  color: brand.accent,
                }}
              >
                {brand.name.toUpperCase()}
              </span>
            )}
          </div>
        </div>

        {/* Category filter tabs for this brand */}
        {brandCategories.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
            <button
              type="button"
              className={selectedCat === 'all' ? 'btn-primary' : 'btn-outline'}
              style={{ padding: '8px 14px', fontSize: 13 }}
              onClick={() => {
                setSelectedCat('all');
                setVisibleCount(12);
              }}
            >
              All Products ({brandProducts.length})
            </button>
            {brandCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={selectedCat === cat.id ? 'btn-primary' : 'btn-outline'}
                style={{ padding: '8px 14px', fontSize: 13 }}
                onClick={() => {
                  setSelectedCat(cat.id);
                  setVisibleCount(12);
                }}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className="product-toolbar" style={{ marginBottom: 20 }}>
          <div className="toolbar-count">
            Showing <strong>{displayedProducts.length}</strong> of <strong>{filteredProducts.length}</strong>{' '}
            {brand.name} Products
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
                aria-label="List View"
              >
                <List size={15} />
              </button>
            </div>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="toolbar-sort-select"
            >
              <option value="featured">Featured</option>
              <option value="best-selling">Best Selling</option>
              <option value="az">Alphabetically A–Z</option>
              <option value="za">Alphabetically Z–A</option>
            </select>
          </div>
        </div>

        {/* Related Brand Products */}
        <div className={viewMode === 'list' ? 'collection-list-stack' : `collection-grid cols-${viewCols}`}>
          {displayedProducts.map((product, idx) => (
            <CatalogProductCard
              key={product.id}
              product={product}
              viewMode={viewMode}
              cardIdx={idx}
              badgeLabel={brand.name}
              eyebrow={findCategoryById(product.categoryId)?.name || product.collectionCategory}
              specRows={(specs, prod) =>
                [
                  specs.modelNumber && `Model: ${specs.modelNumber}`,
                  (specs.wattage || prod.wattage) && `Spec: ${specs.wattage || prod.wattage}`,
                  prod.ipRating,
                  prod.warranty,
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
            <button type="button" className="btn-primary" onClick={() => setVisibleCount((c) => c + 12)}>
              Load More {brand.name} Products ({filteredProducts.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
