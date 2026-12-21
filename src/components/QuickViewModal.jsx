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
  AlertCircle,
} from 'lucide-react';
import { computeCartItemKey, useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { BRANDS } from '../data/catalogue';
import { ProductVariantSelector, useProductVariantState } from './ProductVariantSelector';
import { ZoomableImage } from './ZoomableImage';

export function QuickViewModal({ product, onClose }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [usingVariantImg, setUsingVariantImg] = useState(false);
  const { rfqItems, addRfqItem } = useRfq();
  const { wishlistIds, toggleWishlist } = useWishlist();

  const {
    schema,
    selections,
    handleSelectChange,
    resolved,
    missingGroups,
    isSelectionComplete,
    showValidation,
    validateAndMark,
  } = useProductVariantState(product, {
    preferDefaults: true,
    initialSelections: product?._presetSelections || null,
  });

  useEffect(() => {
    setImgIdx(0);
    setUsingVariantImg(Boolean(product?._presetSelections));
  }, [product?.id, product?._presetSelections]);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  const images =
    product?.images && product.images.length > 0 ? product.images : product ? [product.image] : [];

  useEffect(() => {
    if (!usingVariantImg || !product) return;
    if (typeof resolved.resolvedImageIndex === 'number' && images[resolved.resolvedImageIndex]) {
      setImgIdx(resolved.resolvedImageIndex);
    } else if (resolved.resolvedImage) {
      const idxMatch = images.indexOf(resolved.resolvedImage);
      if (idxMatch !== -1) setImgIdx(idxMatch);
    }
  }, [usingVariantImg, resolved.resolvedImage, resolved.resolvedImageIndex, images, product]);

  if (!product) return null;

  const activeImageSrc =
    usingVariantImg && resolved.resolvedImage
      ? resolved.resolvedImage
      : images[imgIdx] || product.image;

  const isWishlisted = wishlistIds.includes(product.id);
  const cartItemKey = computeCartItemKey(product.id, resolved.variantKey);
  const inExactVariantCart = rfqItems.some(
    (item) => (item.cartItemKey || item.product?.id) === cartItemKey
  );

  const onVariantChange = (groupKey, value) => {
    handleSelectChange(groupKey, value);
    setUsingVariantImg(true);
  };

  const handleAddToCart = () => {
    if (!validateAndMark()) return;
    addRfqItem(product.id, 1, {
      variantKey: resolved.variantKey,
      variantSummary: resolved.variantSummary,
      selectedVariants: selections,
      selectedModelNumber: resolved.resolvedModelNumber,
      selectedImage: activeImageSrc,
    });
    onClose();
  };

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
            <ZoomableImage
              src={activeImageSrc}
              alt={product.name}
              loading="eager"
              fetchPriority="high"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="card-slider-btn prev"
                  onClick={() => {
                    setUsingVariantImg(false);
                    setImgIdx((i) => (i - 1 + images.length) % images.length);
                  }}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="card-slider-btn next"
                  onClick={() => {
                    setUsingVariantImg(false);
                    setImgIdx((i) => (i + 1) % images.length);
                  }}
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
              {product.brandId === 'luker' ? 'LUKER • ' : ''}{product.collectionCategory} • Model:{' '}
              <strong style={{ color: '#0B356E' }}>{resolved.resolvedModelNumber}</strong>
            </div>

            <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.55, margin: '0 0 14px' }}>
              {product.overview}
            </p>

            <div className="qv-specs">
              {product.seriesName && (
                <div><strong>Series:</strong> {product.seriesName}</div>
              )}
              {product.cableSize && (
                <div><strong>Cable Size:</strong> {selections.wireSize || product.cableSize}</div>
              )}
              {(selections.length || product.cableLength) && (
                <div><strong>Length:</strong> {selections.length || product.cableLength}</div>
              )}
              {resolved.resolvedSpecs.dimensions && (
                <div><strong>Dimensions:</strong> {resolved.resolvedSpecs.dimensions}</div>
              )}
              {(resolved.resolvedSpecs.finish || resolved.resolvedSpecs.color) && (
                <div><strong>Color / Finish:</strong> {resolved.resolvedSpecs.finish || resolved.resolvedSpecs.color}</div>
              )}
              <div><strong>Type:</strong> {product.wireType || product.productType}</div>
              <div><strong>Warranty:</strong> {product.warranty}</div>
            </div>

            {schema.groups.length > 0 && (
              <div className="detail-variants-panel" style={{ marginTop: 14 }}>
                <ProductVariantSelector
                  product={product}
                  schema={schema}
                  selections={selections}
                  resolved={resolved}
                  onChange={onVariantChange}
                  showValidation={showValidation}
                />
              </div>
            )}

            {showValidation && !isSelectionComplete && (
              <div className="variant-selection-banner" role="alert" style={{ marginTop: 10 }}>
                <AlertCircle size={15} />
                <span>
                  Please select {missingGroups.map((g) => g.label).join(', ')} before adding to cart.
                </span>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
              <button
                type="button"
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleAddToCart}
              >
                <ShoppingCart size={16} />
                <span>{inExactVariantCart ? 'Add More of Variant' : 'Add to Cart'}</span>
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
