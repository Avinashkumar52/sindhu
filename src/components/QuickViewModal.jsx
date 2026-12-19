import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Heart,
  Star,
  ExternalLink,
} from 'lucide-react';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { BRANDS } from '../data/catalogue';

export function QuickViewModal({ product, onClose }) {
  const [imgIdx, setImgIdx] = useState(0);
  const { addRfqItem } = useRfq();
  const { wishlistIds, toggleWishlist } = useWishlist();

  useEffect(() => {
    setImgIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const colorEntries = product.colorImages ? Object.entries(product.colorImages) : null;
  const activeColorName =
    colorEntries?.find(([, url]) => images[imgIdx] === url)?.[0] || product.color;
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <div className="qv-backdrop" onClick={onClose} role="presentation">
      <div
        className="qv-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${product.name}`}
      >
        <button
          type="button"
          className="qv-close"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <X size={20} />
        </button>

        <div className="qv-grid">
          <div className="qv-gallery">
            <img src={images[imgIdx]} alt={product.name} />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="card-slider-btn prev"
                  onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="card-slider-btn next"
                  onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                  aria-label="Next image"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>

          <div className="qv-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="stock-pill in">
                {BRANDS.find((b) => b.id === product.brandId)?.name || 'SINDHU'}
              </span>
              {product.rating && (
                <span className="rating-pill">
                  <Star size={12} fill="#F59E0B" color="#F59E0B" />
                  <span>{product.rating}</span>
                </span>
              )}
            </div>

            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0B356E', margin: '0 0 6px' }}>
              {product.name}
            </h2>
            <div style={{ fontSize: 13, color: '#64748B', marginBottom: 12 }}>
              {product.brandId === 'luker' ? 'LUKER • ' : ''}{product.collectionCategory} • Model: {product.modelNumber}
            </div>

            <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.55, margin: '0 0 14px' }}>
              {product.overview}
            </p>

            <div className="qv-specs">
              {product.cableSize && (
                <div><strong>Cable Size:</strong> {product.cableSize}</div>
              )}
              {product.cableLength && (
                <div><strong>Length:</strong> {product.cableLength}</div>
              )}
              <div><strong>Color:</strong> {activeColorName}</div>
              <div><strong>Type:</strong> {product.wireType || product.productType}</div>
              <div><strong>Warranty:</strong> {product.warranty}</div>
            </div>

            {colorEntries && (
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0F172A', marginBottom: 6 }}>
                  Cable Colour Preview ({activeColorName})
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {colorEntries.map(([cName, cUrl]) => {
                    const idxMatch = images.indexOf(cUrl);
                    const isSelected = images[imgIdx] === cUrl;
                    return (
                      <button
                        key={cName}
                        type="button"
                        onClick={() => { if (idxMatch !== -1) setImgIdx(idxMatch); }}
                        className={`filter-tab-btn ${isSelected ? 'active' : ''}`}
                        style={{ padding: '4px 10px', fontSize: 12 }}
                      >
                        {cName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
              <button
                type="button"
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => {
                  addRfqItem(product.id, 1);
                  onClose();
                }}
              >
                <ShoppingCart size={16} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                className={`btn-outline ${isWishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={16} fill={isWishlisted ? '#FFFFFF' : 'none'} />
              </button>

              <Link
                to={`/product/${product.id}`}
                className="btn-outline"
                onClick={onClose}
              >
                <ExternalLink size={15} />
                <span>View Product</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
