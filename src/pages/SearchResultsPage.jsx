import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Scale, Check, FileDown } from 'lucide-react';
import { PRODUCTS, CATEGORIES, DOWNLOADS, BRANDS, findCategoryById } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { downloadDocument } from '../utils/downloadHelper';

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const lower = query.toLowerCase();
  const [activeTab, setActiveTab] = useState('all');
  const { compareIds, toggleCompare } = useCompare();

  const matchingCategories = useMemo(() => {
    if (!lower) return CATEGORIES;
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.description.toLowerCase().includes(lower) ||
        c.subcategories.some((s) => s.name.toLowerCase().includes(lower))
    );
  }, [lower]);

  const matchingProducts = useMemo(() => {
    if (!lower) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const cat = findCategoryById(p.categoryId);
      const brand = BRANDS.find((b) => b.id === p.brandId);
      const searchable = [
        p.name,
        p.modelNumber,
        p.productType,
        p.lightingType,
        p.sgProductType,
        p.wireType,
        p.wattage,
        p.wattageValue,
        p.ipRating,
        p.cableSize,
        p.cableLength,
        p.finish,
        p.sweepSize,
        p.motorTech,
        p.collectionCategory,
        p.powerConsumption,
        p.application,
        p.overview,
        cat?.name,
        brand?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return searchable.includes(lower);
    });
  }, [lower]);

  const matchingDownloads = useMemo(() => {
    if (!lower) return DOWNLOADS;
    return DOWNLOADS.filter(
      (d) =>
        d.title.toLowerCase().includes(lower) ||
        d.type.toLowerCase().includes(lower) ||
        d.brand.toLowerCase().includes(lower) ||
        d.category.toLowerCase().includes(lower) ||
        d.summary.toLowerCase().includes(lower)
    );
  }, [lower]);

  const totalMatches =
    matchingProducts.length + matchingCategories.length + matchingDownloads.length;

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Search results</span>
        </nav>

        <h1 className="page-title">Search results</h1>
        <p className="page-subtitle">
          {query
            ? `Found ${totalMatches} structured results for "${query}"`
            : `Browsing all ${totalMatches} catalogue items, categories, and datasheets`}
        </p>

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
            className={`filter-tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            Categories ({matchingCategories.length})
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
              No products, categories, or datasheets found matching &ldquo;{query}&rdquo;.
            </p>
            <Link to="/categories" className="btn-primary">
              Browse All Categories
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {(activeTab === 'all' || activeTab === 'products') && matchingProducts.length > 0 && (
              <section>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                  Products ({matchingProducts.length})
                </h2>
                <div className="cards-grid-3">
                  {matchingProducts.map((product) => {
                    const isCompared = compareIds.includes(product.id);
                    return (
                      <div key={product.id} className="catalogue-card" style={{ justifyContent: 'space-between', gap: 10 }}>
                        <Link to={`/product/${product.id}`} style={{ width: '100%' }}>
                          <img src={product.image} alt={product.name} className="catalogue-card-img" />
                          <div className="catalogue-card-title">{product.name}</div>
                          <div className="catalogue-card-meta">{product.brandId === 'luker' ? 'LUKER • ' : ''}{product.powerConsumption}</div>
                        </Link>
                        <button
                          type="button"
                          className={`btn-outline ${isCompared ? 'active' : ''}`}
                          onClick={() => toggleCompare(product.id)}
                          style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                        >
                          {isCompared ? <Check size={14} /> : <Scale size={14} />}
                          <span>{isCompared ? 'In Compare' : 'Compare'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {(activeTab === 'all' || activeTab === 'categories') && matchingCategories.length > 0 && (
              <section>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                  Categories ({matchingCategories.length})
                </h2>
                <div className="cards-grid-3">
                  {matchingCategories.map((cat) => (
                    <Link key={cat.id} to={`/categories/${cat.id}`} className="catalogue-card">
                      <img src={cat.image} alt={cat.name} className="catalogue-card-img" />
                      <div className="catalogue-card-title">{cat.name}</div>
                      <div className="catalogue-card-meta">{cat.subcategories.length} Subcategories</div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {(activeTab === 'all' || activeTab === 'downloads') && matchingDownloads.length > 0 && (
              <section>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
                  Catalogues, Datasheets &amp; Brochures ({matchingDownloads.length})
                </h2>
                <div className="cards-grid-3">
                  {matchingDownloads.map((item) => (
                    <div key={item.id} className="surface-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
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
