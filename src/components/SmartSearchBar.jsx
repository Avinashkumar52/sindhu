import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, FolderOpen, FileDown, Tag, X, Building2, TrendingUp, ArrowRight } from 'lucide-react';
import { BRANDS } from '../data/catalogue';
import { POPULAR_SEARCHES, getProductQuickSpec, runSmartSearch } from '../utils/smartSearch';

function HighlightText({ text, tokens }) {
  if (!text || !tokens || tokens.length === 0) return text || null;
  const escaped = tokens
    .filter((t) => t.length >= 2)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return text;
  const pattern = escaped.join('|');
  const splitRegex = new RegExp(`(${pattern})`, 'gi');
  const matchRegex = new RegExp(`^(?:${pattern})$`, 'i');
  const parts = String(text).split(splitRegex);
  return parts.map((part, idx) =>
    matchRegex.test(part) ? (
      <mark key={idx} className="smart-search-highlight">
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function SmartSearchBar({ onNavigate, autoFocus = false, fullWidth = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const [query, setQuery] = useState(() => {
    if (location.pathname === '/search') {
      return new URLSearchParams(location.search).get('q') || '';
    }
    return '';
  });
  const [expanded, setExpanded] = useState(() =>
    Boolean(autoFocus || (location.pathname === '/search' && new URLSearchParams(location.search).get('q')))
  );
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (location.pathname === '/search') {
      const urlQ = new URLSearchParams(location.search).get('q') || '';
      setQuery(urlQ);
      if (urlQ) setExpanded(true);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        if (!query.trim() && !autoFocus) {
          setExpanded(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [query, autoFocus]);

  const suggestions = useMemo(() => {
    const q = query.trim();
    if (!q) return null;
    const res = runSmartSearch(q);
    return {
      tokens: res.tokens,
      matchedBrands: res.brands.slice(0, 3),
      matchedCategories: res.categories.slice(0, 3),
      matchedSubcategories: res.subcategories.slice(0, 3),
      matchedProducts: res.products.slice(0, 6),
      matchedDownloads: res.downloads.slice(0, 2),
      totalProducts: res.products.length,
      total: res.total,
    };
  }, [query]);

  const flatActionItems = useMemo(() => {
    if (!suggestions) return [];
    const items = [];
    suggestions.matchedBrands.forEach((b) => items.push(`/brands/${b.id}`));
    suggestions.matchedCategories.forEach((c) => items.push(`/categories/${c.id}`));
    suggestions.matchedSubcategories.forEach((s) => items.push(`/categories/${s.categoryId}/${s.id}`));
    suggestions.matchedProducts.forEach((p) => items.push(`/product/${p.id}`));
    suggestions.matchedDownloads.forEach((d) =>
      items.push(d.resolvedCategoryId ? `/categories/${d.resolvedCategoryId}` : '/downloads')
    );
    if (suggestions.total > 0 && query.trim()) {
      items.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
    return items;
  }, [suggestions, query]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  const go = (path) => {
    setOpen(false);
    setActiveIndex(-1);
    navigate(path);
    if (onNavigate) onNavigate();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeIndex >= 0 && flatActionItems[activeIndex]) {
      go(flatActionItems[activeIndex]);
      return;
    }
    const q = query.trim();
    if (q) {
      go(`/search?q=${encodeURIComponent(q)}`);
    } else {
      go('/search');
    }
  };

  const activateExpand = () => {
    if (!expanded) {
      setExpanded(true);
      setOpen(true);
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
    } else {
      setOpen(true);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (e.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
      if (!query.trim() && !autoFocus) {
        setExpanded(false);
      }
      inputRef.current?.blur();
      return;
    }
    if (!suggestions || flatActionItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatActionItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatActionItems.length - 1 : prev - 1));
    }
  };

  const applyQuickQuery = (term) => {
    setQuery(term);
    setOpen(true);
    go(`/search?q=${encodeURIComponent(term)}`);
  };

  const clearQuery = () => {
    setQuery('');
    setActiveIndex(-1);
    setOpen(true);
    inputRef.current?.focus();
  };

  let runningIdx = -1;
  const nextItemIndex = () => {
    runningIdx += 1;
    return runningIdx;
  };

  const isExpanded = expanded || Boolean(query.trim()) || autoFocus;

  return (
    <div
      ref={wrapperRef}
      className={`header-search ${isExpanded ? 'is-expanded' : 'is-collapsed'}`}
      style={fullWidth ? { maxWidth: '100%' } : undefined}
    >
      <form onSubmit={handleSubmit} role="search" className="smart-search-morph-form">
        <div
          className="smart-search-pill-box"
          onClick={!isExpanded ? activateExpand : undefined}
        >
          {!isExpanded && (
            <button
              type="button"
              className="smart-search-trigger-label"
              onClick={activateExpand}
              aria-label="Open smart search"
            >
              <span>Search</span>
            </button>
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            autoFocus={autoFocus}
            tabIndex={isExpanded ? 0 : -1}
            onFocus={() => {
              setExpanded(true);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            onChange={(e) => {
              setExpanded(true);
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder="Search products, wattage, brands..."
            aria-label="Smart search electrical products"
            aria-expanded={open}
            aria-autocomplete="list"
          />
          {query && (
            <button
              type="button"
              className="header-search-clear"
              onClick={clearQuery}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="smart-search-circle-btn"
          aria-label="Submit search"
          tabIndex={isExpanded ? 0 : -1}
          onClick={(e) => {
            if (!query.trim()) {
              e.preventDefault();
              setOpen(true);
              inputRef.current?.focus();
            }
          }}
        >
          <Search size={17} />
        </button>
      </form>

      {open && (
        <div className="smart-search-dropdown" role="listbox">
          {!suggestions ? (
            <div className="smart-search-discovery">
              <div className="smart-search-group">
                <div className="smart-search-group-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <TrendingUp size={12} />
                  <span>Popular Searches</span>
                </div>
                <div className="smart-search-chips">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="smart-search-chip"
                      onClick={() => applyQuickQuery(term)}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div className="smart-search-group" style={{ marginTop: 10 }}>
                <div className="smart-search-group-label" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Building2 size={12} />
                  <span>Authorised Brands</span>
                </div>
                <div className="smart-search-brand-pills">
                  {BRANDS.filter((b) => Boolean(b.logo)).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      className="smart-search-brand-pill"
                      onClick={() => go(`/brands/${b.id}`)}
                    >
                      {b.logo ? (
                        <img src={b.logo} alt={b.name} className="smart-search-brand-logo" />
                      ) : (
                        <span>{b.name}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : suggestions.total === 0 ? (
            <div className="smart-search-empty">
              <p style={{ margin: '0 0 10px' }}>
                No matches found for &ldquo;{query.trim()}&rdquo;. Try searching a brand or product type:
              </p>
              <div className="smart-search-chips">
                {POPULAR_SEARCHES.slice(0, 5).map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="smart-search-chip"
                    onClick={() => applyQuickQuery(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {suggestions.matchedBrands.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Brands</div>
                  {suggestions.matchedBrands.map((b) => {
                    const idx = nextItemIndex();
                    return (
                      <button
                        key={b.id}
                        type="button"
                        role="option"
                        aria-selected={activeIndex === idx}
                        className={`smart-search-item ${activeIndex === idx ? 'is-focused' : ''}`}
                        onClick={() => go(`/brands/${b.id}`)}
                      >
                        {b.logo ? (
                          <img src={b.logo} alt="" className="smart-search-thumb smart-search-thumb-logo" />
                        ) : (
                          <Building2 size={15} />
                        )}
                        <div className="smart-search-item-body">
                          <span className="smart-search-item-title">
                            <HighlightText text={b.name} tokens={suggestions.tokens} />
                          </span>
                          <span className="smart-search-item-sub">{b.tagline}</span>
                        </div>
                        <ArrowRight size={13} className="smart-search-chevron" />
                      </button>
                    );
                  })}
                </div>
              )}

              {suggestions.matchedCategories.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Categories</div>
                  {suggestions.matchedCategories.map((c) => {
                    const idx = nextItemIndex();
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="option"
                        aria-selected={activeIndex === idx}
                        className={`smart-search-item ${activeIndex === idx ? 'is-focused' : ''}`}
                        onClick={() => go(`/categories/${c.id}`)}
                      >
                        <FolderOpen size={15} style={{ flexShrink: 0, color: '#0B356E' }} />
                        <div className="smart-search-item-body">
                          <span className="smart-search-item-title">
                            <HighlightText text={c.name} tokens={suggestions.tokens} />
                          </span>
                          <span className="smart-search-item-sub">
                            {c.subcategories.length} subcategories
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {suggestions.matchedSubcategories.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Subcategories</div>
                  {suggestions.matchedSubcategories.map((s) => {
                    const idx = nextItemIndex();
                    return (
                      <button
                        key={`${s.categoryId}-${s.id}`}
                        type="button"
                        role="option"
                        aria-selected={activeIndex === idx}
                        className={`smart-search-item ${activeIndex === idx ? 'is-focused' : ''}`}
                        onClick={() => go(`/categories/${s.categoryId}/${s.id}`)}
                      >
                        <Tag size={14} style={{ flexShrink: 0, color: '#0B356E' }} />
                        <div className="smart-search-item-body">
                          <span className="smart-search-item-title">
                            <HighlightText text={s.name} tokens={suggestions.tokens} />
                          </span>
                          <span className="smart-search-item-sub">in {s.categoryName}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {suggestions.matchedProducts.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">
                    Products ({suggestions.totalProducts} matched)
                  </div>
                  {suggestions.matchedProducts.map((p) => {
                    const idx = nextItemIndex();
                    const quickSpec = getProductQuickSpec(p);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        role="option"
                        aria-selected={activeIndex === idx}
                        className={`smart-search-item ${activeIndex === idx ? 'is-focused' : ''}`}
                        onClick={() => go(`/product/${p.id}`)}
                      >
                        <img src={p.image} alt="" className="smart-search-thumb" />
                        <div className="smart-search-item-body">
                          <span className="smart-search-item-title">
                            <HighlightText text={p.name} tokens={suggestions.tokens} />
                          </span>
                          {(quickSpec || p.modelNumber) && (
                            <span className="smart-search-item-sub">
                              {[quickSpec, p.modelNumber].filter(Boolean).join(' • ')}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {suggestions.matchedDownloads.length > 0 && (
                <div className="smart-search-group">
                  <div className="smart-search-group-label">Datasheets &amp; Brochures</div>
                  {suggestions.matchedDownloads.map((d) => {
                    const idx = nextItemIndex();
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="option"
                        aria-selected={activeIndex === idx}
                        className={`smart-search-item ${activeIndex === idx ? 'is-focused' : ''}`}
                        onClick={() =>
                          go(d.resolvedCategoryId ? `/categories/${d.resolvedCategoryId}` : '/downloads')
                        }
                      >
                        <FileDown size={15} style={{ flexShrink: 0, color: '#0B356E' }} />
                        <div className="smart-search-item-body">
                          <span className="smart-search-item-title">
                            <HighlightText text={d.title} tokens={suggestions.tokens} />
                          </span>
                          <span className="smart-search-item-sub">{d.type}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {(() => {
                const idx = nextItemIndex();
                return (
                  <button
                    type="button"
                    role="option"
                    aria-selected={activeIndex === idx}
                    className={`smart-search-footer-btn ${activeIndex === idx ? 'is-focused' : ''}`}
                    onClick={() => go(`/search?q=${encodeURIComponent(query.trim())}`)}
                  >
                    View all {suggestions.total} search results for &ldquo;{query.trim()}&rdquo; →
                  </button>
                );
              })()}
            </>
          )}
        </div>
      )}
    </div>
  );
}
