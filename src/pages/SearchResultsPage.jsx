import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Scale, Check, FileDown, ShoppingCart, Search, X, ArrowRight } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { downloadDocument } from '../utils/downloadHelper';
import { POPULAR_SEARCHES, getProductQuickSpec, runSmartSearch } from '../utils/smartSearch';
import { ResilientImage } from '../components/ResilientImage';

const PRODUCTS_PAGE_SIZE = 36;

export function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const [localInput, setLocalInput] = useState(query);
  const [activeTab, setActiveTab] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PAGE_SIZE);
  const { compareIds, toggleCompare } = useCompare();
  const { addRfqItem, rfqItems } = useRfq();

  useEffect(() => {
    setLocalInput(query);
    setVisibleCount(PRODUCTS_PAGE_SIZE);
  }, [query]);

  const {
    brands: matchingBrands,
    categories: matchingCategories,
    subcategories: matchingSubcategories,
    products: matchingProducts,
    downloads: matchingDownloads,
    total: totalMatches,
  } = useMemo(() => runSmartSearch(query), [query]);

  const visibleProducts = useMemo(
    () => matchingProducts.slice(0, visibleCount),
    [matchingProducts, visibleCount]
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const cleaned = localInput.trim();
    if (cleaned) setSearchParams({ q: cleaned });
    else setSearchParams({});
  };

  const applyQuickTerm = (term) => {
    setLocalInput(term);
    setSearchParams({ q: term });
    setActiveTab('all');
  };

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Search results</span>
        </nav>

        <h1 className="page-title">Smart Search</h1>
        <p className="page-subtitle">
          {query
            ? `Found ${totalMatches} structured results for "${query}"`
            : `Search across ${totalMatches} catalogue products, brands, categories, and datasheets`}
        </p>

        {/* Inline Smart Search Refinement Bar */}
        <form className="search-page-bar" onSubmit={handleSearchSubmit} role="search">
          <Search size={18} className="search-page-bar-icon" />
          <input
            type="text"
            value={localInput}
            onChange={(e) => setLocalInput(e.target.value)}
            placeholder="Search by product name, brand (Orient, LUKER, Schneider...), wattage, sqmm, MCB, fan..."
            aria-label="Refine search query"
          />
          {localInput && (
            <button
              type="button"
              className="search-page-clear"
              onClick={() => {
                setLocalInput('');
                setSearchParams({});
              }}
              aria-label="Clear query"
            >
              <X size={16} />
            </button>
          )}
          <button type="submit" className="btn-primary">
            <span>Search</span>
          </button>
        </form>

        {/* Quick Search Chips */}
        <div className="search-quick-row">
          <span className="search-quick-label">Try:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className={`smart-search-chip ${query.toLowerCase() === term.toLowerCase() ? 'active' : ''}`}
              onClick={() => applyQuickTerm(term)}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Smart Search Structured Tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          <button
            type="button"
            className={`filter-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All ({totalMatches})
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products ({matchingProducts.length})
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${activeTab === 'brands' ? 'active' : ''}`}
            onClick={() => setActiveTab('brands')}
          >
            Brands ({matchingBrands.length})
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            Categories ({matchingCategories.length + matchingSubcategories.length})
          </button>
          <button
            type="button"
            className={`filter-tab-btn ${activeTab === 'downloads' ? 'active' : ''}`}
            onClick={() => setActiveTab('downloads')}
          >
            Datasheets &amp; Brochures ({matchingDownloads.length})
          </button>
        </div>

        {totalMatches === 0 ? (
          <div className="surface-panel" style={{ textAlign: 'center', padding: 40 }}>
            <p style={{ margin: '0 0 14px', color: '#475569' }}>
              No products, brands, categories, or datasheets found matching &ldquo;{query}&rdquo;.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setLocalInput('');
                  setSearchParams({});
                }}
              >
                Reset Search
              </button>
              <Link to="/categories" className="btn-primary">
                Browse All Categories
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {(activeTab === 'all' || activeTab === 'brands') && matchingBrands.length > 0 && (
              <section>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                  Authorised Brands ({matchingBrands.length})
                </h2>
                <div className="cards-grid-3">
                  {matchingBrands.map((brand) => (
                    <Link
                      key={brand.id}
                      to={`/brands/${brand.id}`}
                      className="catalogue-card search-brand-card"
                      style={{ justifyContent: 'space-between', gap: 10 }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {brand.logo && (
                          <img
                            src={brand.logo}
                            alt={brand.name}
                            style={{ width: 64, height: 36, objectFit: 'contain', background: '#fff', padding: 4, borderRadius: 6, border: '1px solid #e2ebf5' }}
                          />
                        )}
                        <div>
                          <div className="catalogue-card-title">{brand.name}</div>
                          <div className="catalogue-card-meta">{brand.tagline}</div>
                        </div>
                      </div>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5, fontWeight: 700, color: '#0B356E' }}>
                        <span>View Brand Products</span>
                        <ArrowRight size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {(activeTab === 'all' || activeTab === 'products') && matchingProducts.length > 0 && (
              <section>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                  Products ({matchingProducts.length})
                </h2>
                <div className="cards-grid-3">
                  {visibleProducts.map((product, idx) => {
                    const isCompared = compareIds.includes(product.id);
                    const inCart = rfqItems.some((item) => item.productId === product.id);
                    const quickSpec = getProductQuickSpec(product);
                    return (
                      <div
                        key={product.id}
                        className="catalogue-card"
                        style={{ justifyContent: 'space-between', gap: 10 }}
                      >
                        <Link to={`/product/${product.id}`} style={{ width: '100%' }}>
                          <ResilientImage
                            src={product.image}
                            alt={product.name}
                            className="catalogue-card-img"
                            loading={idx < 6 ? 'eager' : 'lazy'}
                            fallbackSrc="/images/cat-led.jpg"
                          />
                          <div className="catalogue-card-title">{product.name}</div>
                          <div className="catalogue-card-meta">
                            {quickSpec || product.powerConsumption || product.modelNumber}
                          </div>
                        </Link>
                        <div style={{ display: 'flex', gap: 8, width: '100%', marginTop: 4 }}>
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={() => addRfqItem(product.id, 1)}
                            style={{ flex: 1, justifyContent: 'center', padding: '8px 10px', fontSize: 13 }}
                          >
                            <ShoppingCart size={14} />
                            <span>{inCart ? 'Add More' : 'Add to Cart'}</span>
                          </button>
                          <button
                            type="button"
                            className={`btn-outline ${isCompared ? 'active' : ''}`}
                            onClick={() => toggleCompare(product.id)}
                            style={{ justifyContent: 'center', padding: '8px 10px', fontSize: 13 }}
                            title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                          >
                            {isCompared ? <Check size={14} /> : <Scale size={14} />}
                            <span>{isCompared ? 'Added' : 'Compare'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {visibleCount < matchingProducts.length && (
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setVisibleCount((c) => c + PRODUCTS_PAGE_SIZE)}
                    >
                      Show More Products ({matchingProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </section>
            )}

            {(activeTab === 'all' || activeTab === 'categories') &&
              (matchingCategories.length > 0 || matchingSubcategories.length > 0) && (
                <section>
                  <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                    Categories &amp; Subcategories ({matchingCategories.length + matchingSubcategories.length})
                  </h2>

                  {matchingSubcategories.length > 0 && (
                    <div className="search-quick-row" style={{ marginBottom: 16 }}>
                      {matchingSubcategories.slice(0, 18).map((sub) => (
                        <Link
                          key={`${sub.categoryId}-${sub.id}`}
                          to={`/categories/${sub.categoryId}/${sub.id}`}
                          className="smart-search-chip"
                        >
                          {sub.name} ({sub.categoryName})
                        </Link>
                      ))}
                    </div>
                  )}

                  {matchingCategories.length > 0 && (
                    <div className="cards-grid-3">
                      {matchingCategories.map((cat) => (
                        <Link key={cat.id} to={`/categories/${cat.id}`} className="catalogue-card">
                          <img src={cat.image} alt={cat.name} className="catalogue-card-img" />
                          <div className="catalogue-card-title">{cat.name}</div>
                          <div className="catalogue-card-meta">
                            {cat.subcategories.length} Subcategories
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              )}

            {(activeTab === 'all' || activeTab === 'downloads') && matchingDownloads.length > 0 && (
              <section>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                  Catalogues, Datasheets &amp; Brochures ({matchingDownloads.length})
                </h2>
                <div className="cards-grid-3">
                  {matchingDownloads.map((item) => (
                    <div
                      key={item.id}
                      className="surface-panel"
                      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}
                    >
                      <div>
                        <span className="doc-type-badge">{item.type}</span>
                        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0B356E', margin: '10px 0 6px' }}>
                          {item.title}
                        </h3>
                        <p style={{ fontSize: 13, color: '#475569', margin: 0 }}>{item.summary}</p>
                      </div>
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ width: '100%', justifyContent: 'center' }}
                        onClick={() => downloadDocument(item)}
                      >
                        <FileDown size={15} />
                        <span>Download</span>
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
