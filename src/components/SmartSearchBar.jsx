import React, { useMemo, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FolderOpen, Package, FileDown, Tag } from 'lucide-react';
import { CATEGORIES, PRODUCTS, DOWNLOADS } from '../data/catalogue';

export function SmartSearchBar({ onNavigate, autoFocus = false, fullWidth = false }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const matchedCategories = CATEGORIES.filter((c) =>
      c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedSubcategories = CATEGORIES.flatMap((c) =>
      c.subcategories
        .filter((s) => s.name.toLowerCase().includes(q))
        .map((s) => ({ ...s, categoryId: c.id, categoryName: c.name }))
    ).slice(0, 3);

    const matchedProducts = PRODUCTS.filter((p) => {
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
        p.application,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    }).slice(0, 5);

    const matchedDownloads = DOWNLOADS.filter(
      (d) => d.title.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)
    ).slice(0, 2);

    const total =
      matchedCategories.length +
      matchedSubcategories.length +
      matchedProducts.length +
      matchedDownloads.length;

    return {
      matchedCategories,
      matchedSubcategories,
      matchedProducts,
      matchedDownloads,
      total,
    };
  }, [query]);

  const go = (path) => {
    setOpen(false);
    navigate(path);
    if (onNavigate) onNavigate();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      go(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="header-search"
      style={fullWidth ? { maxWidth: '100%' } : undefined}
    >
      <form onSubmit={handleSubmit}>
        <Search size={16} className="header-search-icon" />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search products, wattage, brands, datasheets..."
          aria-label="Smart search electrical products"
        />
      </form>

      {open && suggestions && (
        <div className="smart-search-dropdown">
          {suggestions.total === 0 ? (
            <div className="smart-search-empty">
              No direct matches for &ldquo;{query}&rdquo;. Press Enter to search all results.
            </div>
          ) : (
            <>
              {suggestions.matchedCategories.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Categories</div>
                  {suggestions.matchedCategories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="smart-search-item"
                      onClick={() => go(`/categories/${c.id}`)}
                    >
                      <FolderOpen size={14} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {suggestions.matchedSubcategories.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Subcategories</div>
                  {suggestions.matchedSubcategories.map((s) => (
                    <button
                      key={`${s.categoryId}-${s.id}`}
                      type="button"
                      className="smart-search-item"
                      onClick={() => go(`/categories/${s.categoryId}/${s.id}`)}
                    >
                      <Tag size={14} />
                      <span>
                        {s.name} <small style={{ color: '#64748B' }}>in {s.categoryName}</small>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {suggestions.matchedProducts.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Products</div>
                  {suggestions.matchedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="smart-search-item"
                      onClick={() => go(`/product/${p.id}`)}
                    >
                      <Package size={14} />
                      <span>
                        {p.name}{' '}
                        <small style={{ color: '#64748B' }}>({p.wattage})</small>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {suggestions.matchedDownloads.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Datasheets &amp; Brochures</div>
                  {suggestions.matchedDownloads.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      className="smart-search-item"
                      onClick={() => go(d.categoryId ? `/categories/${d.categoryId}` : '/downloads')}
                    >
                      <FileDown size={14} />
                      <span>{d.title}</span>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="smart-search-footer-btn"
                onClick={() => go(`/search?q=${encodeURIComponent(query.trim())}`)}
              >
                View all search results for &ldquo;{query.trim()}&rdquo; →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
