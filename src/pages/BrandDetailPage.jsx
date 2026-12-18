import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  Eye,
  ShoppingCart,
  Scale,
  Check,
  Star,
  LayoutGrid,
  List,
} from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS, findCategoryById, productMatchesCategory } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { ResilientImage } from '../components/ResilientImage';

function BrandProductCard({ product, brandName, viewMode, onQuickView, cardIdx = 0 }) {
  const [imgIdx, setImgIdx] = useState(0);
  const { compareIds, toggleCompare } = useCompare();
  const { rfqItems, addRfqItem } = useRfq();
  const { wishlistIds, toggleWishlist } = useWishlist();

  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const isCompared = compareIds.includes(product.id);
  const inRfq = rfqItems.some((i) => i.product.id === product.id);
  const isWishlisted = wishlistIds.includes(product.id);
  const catName =
    findCategoryById(product.categoryId)?.name || product.collectionCategory;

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

        <span className="stock-badge-corner in">{brandName}</span>

        <Link to={`/product/${product.id}`} className="collection-card-img-link">
          <ResilientImage
            src={images[imgIdx]}
            alt={product.name}
            loading={cardIdx < 6 ? 'eager' : 'lazy'}
            fetchPriority={cardIdx < 2 ? 'high' : undefined}
            fallbackSrc="/images/cat-led.jpg"
          />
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
          <span className="collection-cat-tag">{catName}</span>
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
          {product.modelNumber && <span>Model: {product.modelNumber}</span>}
          {product.wattage && <span>Spec: {product.wattage}</span>}
          {product.ipRating && <span>{product.ipRating}</span>}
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
            <span>{inRfq ? 'Added to Cart' : 'Add to Cart'}</span>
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
            <BrandProductCard
              key={product.id}
              product={product}
              brandName={brand.name}
              viewMode={viewMode}
              onQuickView={setQuickViewProduct}
              cardIdx={idx}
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
