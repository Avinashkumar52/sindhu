import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Eye,
  ShoppingCart,
  Scale,
  Check,
  Star,
} from 'lucide-react';
import { BRANDS } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { computeCartItemKey, useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';
import { ResilientImage } from './ResilientImage';
import { ProductVariantSelector, useProductVariantState } from './ProductVariantSelector';

export function CatalogProductCard({
  product,
  viewMode = 'grid',
  cardIdx = 0,
  badgeLabel,
  eyebrow,
  subtitle,
  specRows,
  fallbackImg = '/images/cat-led.webp',
  onQuickView,
}) {
  const [sliderIdx, setSliderIdx] = useState(0);
  const [usingVariantOverride, setUsingVariantOverride] = useState(false);

  const { compareIds, toggleCompare } = useCompare();
  const { rfqItems, addRfqItem } = useRfq();
  const { wishlistIds, toggleWishlist } = useWishlist();

  const variantState = useProductVariantState(product);
  const {
    schema,
    selections,
    handleSelectChange,
    resolved,
    isSelectionComplete,
    showValidation,
    validateAndMark,
  } = variantState;

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  useEffect(() => {
    setSliderIdx(0);
    setUsingVariantOverride(false);
  }, [product.id]);

  // Sync card preview image when user selects a colour/finish/frame option
  const onVariantSelect = (groupKey, value) => {
    handleSelectChange(groupKey, value);
    setUsingVariantOverride(true);
  };

  useEffect(() => {
    if (!usingVariantOverride) return;
    if (typeof resolved.resolvedImageIndex === 'number' && images[resolved.resolvedImageIndex]) {
      setSliderIdx(resolved.resolvedImageIndex);
    } else if (resolved.resolvedImage) {
      const matchIdx = images.indexOf(resolved.resolvedImage);
      if (matchIdx !== -1) setSliderIdx(matchIdx);
    }
  }, [usingVariantOverride, resolved.resolvedImage, resolved.resolvedImageIndex, images]);

  const activeImageSrc =
    usingVariantOverride && resolved.resolvedImage
      ? resolved.resolvedImage
      : images[sliderIdx] || product.image;

  const brandName =
    badgeLabel || BRANDS.find((b) => b.id === product.brandId)?.name || 'SINDHU';

  const cartItemKey = computeCartItemKey(product.id, resolved.variantKey);
  const inExactVariantCart = rfqItems.some(
    (item) => (item.cartItemKey || item.product?.id) === cartItemKey
  );
  const isCompared = compareIds.includes(product.id);
  const isWishlisted = wishlistIds.includes(product.id);

  const computedSpecs = specRows
    ? specRows(resolved.resolvedSpecs, product)
    : [
        product.cableSize && !resolved.resolvedSpecs.dimensions?.includes(product.cableSize)
          ? `Size: ${product.cableSize}`
          : null,
        product.cableLength ? `Length: ${product.cableLength}` : null,
        resolved.resolvedSpecs.color && `Color: ${resolved.resolvedSpecs.color}`,
        resolved.resolvedModelNumber && `Model: ${resolved.resolvedModelNumber}`,
      ].filter(Boolean);

  const handleAddToCart = () => {
    if (!validateAndMark()) return;
    addRfqItem(product.id, 1, {
      variantKey: resolved.variantKey,
      variantSummary: resolved.variantSummary,
      selectedVariants: selections,
      selectedModelNumber: resolved.resolvedModelNumber,
      selectedImage: activeImageSrc,
    });
  };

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
            src={activeImageSrc}
            alt={product.name}
            loading={cardIdx < 6 ? 'eager' : 'lazy'}
            fetchPriority={cardIdx < 2 ? 'high' : undefined}
            fallbackSrc={fallbackImg}
          />
        </Link>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="card-slider-btn prev"
              onClick={() => {
                setUsingVariantOverride(false);
                setSliderIdx((i) => (i - 1 + images.length) % images.length);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="card-slider-btn next"
              onClick={() => {
                setUsingVariantOverride(false);
                setSliderIdx((i) => (i + 1) % images.length);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={14} />
            </button>
          </>
        )}
      </div>

      <div className="collection-card-body">
        <div className="collection-card-topmeta">
          <span className="collection-cat-tag">
            {eyebrow || (product.brandId === 'luker' ? `LUKER • ${product.collectionCategory}` : product.collectionCategory)}
          </span>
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

        {subtitle && (
          <div style={{ fontSize: 11.5, color: '#E85A1B', fontWeight: 700, marginBottom: 4 }}>
            {subtitle}
          </div>
        )}

        <div className="collection-card-specs">
          {computedSpecs.map((row, idx) => (
            <span key={idx}>{row}</span>
          ))}
        </div>

        {schema.groups.length > 0 && (
          <ProductVariantSelector
            product={product}
            schema={schema}
            selections={selections}
            onChange={onVariantSelect}
            showValidation={showValidation}
            compact
          />
        )}

        <div className="collection-card-actions">
          <button
            type="button"
            className="btn-primary"
            style={{
              flex: 1,
              justifyContent: 'center',
              padding: '8px 10px',
              fontSize: 12.5,
              opacity: showValidation && !isSelectionComplete ? 0.85 : 1,
            }}
            onClick={handleAddToCart}
          >
            <ShoppingCart size={14} />
            <span>{inExactVariantCart ? '+1 Cart' : 'Add to Cart'}</span>
          </button>

          {onQuickView && (
            <button
              type="button"
              className="btn-outline"
              style={{ padding: '8px 10px', fontSize: 12.5 }}
              onClick={() => onQuickView(product, selections)}
              title="Quick View"
            >
              <Eye size={14} />
              <span>Quick View</span>
            </button>
          )}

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

