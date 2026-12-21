import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Mail,
  Scale,
  Check,
  ShoppingCart,
  FileDown,
  MessageCircle,
  Plus,
  Minus,
  AlertCircle,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  BRANDS,
  DOWNLOADS,
  CONTACT_INFO,
  findCategoryById,
  productMatchesCategory,
} from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { computeCartItemKey, useRfq } from '../context/RfqContext';
import { downloadDocument } from '../utils/downloadHelper';
import { ProductVariantSelector, useProductVariantState } from '../components/ProductVariantSelector';
import { ZoomableImage } from '../components/ZoomableImage';

export function ProductDetailPage() {
  const { productId } = useParams();
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const category = findCategoryById(product.categoryId) || CATEGORIES[1];
  const brand = BRANDS.find((b) => b.id === product.brandId);
  const subcategory =
    category.subcategories.find((s) => s.id === product.subcategoryId) || category.subcategories[0];

  const { compareIds, toggleCompare } = useCompare();
  const isCompared = compareIds.includes(product.id);
  const { rfqItems, addRfqItem } = useRfq();
  const categoryDownload = DOWNLOADS.find(
    (d) =>
      d.categoryId === category.id ||
      (category.id === 'wires-cables' && (d.categoryId === 'wires' || d.categoryId === 'cables'))
  );

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image, category.image];

  const [activeThumb, setActiveThumb] = useState(0);
  const [usingVariantImg, setUsingVariantImg] = useState(false);
  const [qty, setQty] = useState(1);

  const {
    schema,
    selections,
    handleSelectChange,
    resolved,
    missingGroups,
    isSelectionComplete,
    showValidation,
    validateAndMark,
  } = useProductVariantState(product, { preferDefaults: true });

  useEffect(() => {
    setActiveThumb(0);
    setUsingVariantImg(false);
    setQty(1);
  }, [productId]);

  useEffect(() => {
    if (!usingVariantImg) return;
    if (typeof resolved.resolvedImageIndex === 'number' && galleryImages[resolved.resolvedImageIndex]) {
      setActiveThumb(resolved.resolvedImageIndex);
    } else if (resolved.resolvedImage) {
      const idxMatch = galleryImages.indexOf(resolved.resolvedImage);
      if (idxMatch !== -1) setActiveThumb(idxMatch);
    }
  }, [usingVariantImg, resolved.resolvedImage, resolved.resolvedImageIndex, galleryImages]);

  const activeImageSrc =
    usingVariantImg && resolved.resolvedImage
      ? resolved.resolvedImage
      : galleryImages[activeThumb] || product.image;

  const cartItemKey = computeCartItemKey(product.id, resolved.variantKey);
  const inExactVariantCart = rfqItems.some(
    (item) => (item.cartItemKey || item.product?.id) === cartItemKey
  );

  const onVariantChange = (groupKey, value) => {
    handleSelectChange(groupKey, value);
    setUsingVariantImg(true);
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => productMatchesCategory(p, category.id) && p.id !== product.id
  ).slice(0, 4);

  const formattedSpecsText = resolved.variantSummary || product.wattage || 'Standard';
  const enquiryString = `${product.name} (Model: ${resolved.resolvedModelNumber || 'Standard'}, ${formattedSpecsText}, Qty: ${qty})`;

  const whatsappMessage = encodeURIComponent(
    `Hello SINDHU Electricals, I would like to enquire about:\nProduct: ${product.name}\nModel: ${resolved.resolvedModelNumber || 'Standard'}\nConfiguration: ${formattedSpecsText}\nQuantity: ${qty}`
  );

  const handleAddToCart = () => {
    if (!validateAndMark()) return;
    addRfqItem(product.id, qty, {
      variantKey: resolved.variantKey,
      variantSummary: resolved.variantSummary,
      selectedVariants: selections,
      selectedModelNumber: resolved.resolvedModelNumber,
      selectedImage: activeImageSrc,
    });
  };

  const handleGuardedAction = (e) => {
    if (!validateAndMark()) {
      e.preventDefault();
    }
  };

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/categories/${category.id}`}>{category.name}</Link>
          <ChevronRight size={14} />
          <Link to={`/categories/${category.id}/${subcategory.id}`}>{subcategory.name}</Link>
          <ChevronRight size={14} />
          <span className="current">{product.name}</span>
        </nav>

        <div className="product-detail-card">
          <div>
            <div className="product-gallery-main">
              <ZoomableImage
                src={activeImageSrc}
                alt={product.name}
                fallbackSrc={category.image}
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="product-thumbs">
                {galleryImages.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    className={`product-thumb-btn ${activeThumb === idx ? 'active' : ''}`}
                    onClick={() => {
                      setUsingVariantImg(false);
                      setActiveThumb(idx);
                    }}
                    aria-label={`View angle ${idx + 1}`}
                  >
                    <img src={src} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
              <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0B356E', margin: 0 }}>
                {product.name}
              </h1>
              {resolved.resolvedModelNumber && (
                <span className="compare-wattage-pill">Model: {resolved.resolvedModelNumber}</span>
              )}
              {brand && (
                <span className="compare-wattage-pill">Brand: {brand.name}</span>
              )}
            </div>
            <div style={{ fontSize: 13.5, color: '#64748B', marginBottom: 16 }}>
              {category.name} / {subcategory.name}
            </div>

            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>
              Product Overview
            </h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, color: '#334155', margin: '0 0 18px' }}>
              {product.overview}
            </p>

            {/* Universal Dynamic Variant Selector */}
            {schema.groups.length > 0 && (
              <div className="detail-variants-panel">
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

            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>
              Technical Specifications &amp; Standards
            </h2>
            <table className="specs-table">
              <tbody>
                {brand && (
                  <tr>
                    <th>Brand</th>
                    <td>{brand.name}</td>
                  </tr>
                )}
                {resolved.resolvedModelNumber && (
                  <tr>
                    <th>Model / Code</th>
                    <td><strong>{resolved.resolvedModelNumber}</strong></td>
                  </tr>
                )}
                <tr>
                  <th>Product Type</th>
                  <td>{product.productType || product.lightingType}</td>
                </tr>
                {product.seriesName && (
                  <tr>
                    <th>Series</th>
                    <td>{product.seriesName}</td>
                  </tr>
                )}
                {resolved.resolvedSpecs.powerConsumption && (
                  <tr>
                    <th>Power / Rating</th>
                    <td>{resolved.resolvedSpecs.powerConsumption}</td>
                  </tr>
                )}
                <tr>
                  <th>Dimensions / Packing</th>
                  <td>{resolved.resolvedSpecs.dimensions}</td>
                </tr>
                <tr>
                  <th>Warranty</th>
                  <td>{product.warranty}</td>
                </tr>
                <tr>
                  <th>{product.brandId === 'goldmedal' ? 'Module / Specification' : 'Wattage / Rating Spec'}</th>
                  <td>
                    {Array.isArray(product.wattageOptions)
                      ? product.wattageOptions.join(' • ')
                      : resolved.resolvedSpecs.wattage || product.wattageOptions}
                  </td>
                </tr>
                {(resolved.resolvedSpecs.finish || resolved.resolvedSpecs.color) && (
                  <tr>
                    <th>{product.collectionCategory === 'Fans' ? 'Finish' : 'Colour / Finish'}</th>
                    <td>{resolved.resolvedSpecs.finish || resolved.resolvedSpecs.color}</td>
                  </tr>
                )}
                {resolved.resolvedSpecs.poleType && (
                  <tr>
                    <th>Poles / Configuration</th>
                    <td>{resolved.resolvedSpecs.poleType}</td>
                  </tr>
                )}
                <tr>
                  <th>Mounting Type</th>
                  <td>{product.mountingType || '-'}</td>
                </tr>
                <tr>
                  <th>Applicable Standards</th>
                  <td>{product.standards || 'IS / BIS Certified'}</td>
                </tr>
                <tr>
                  <th>Application</th>
                  <td>{product.application}</td>
                </tr>
              </tbody>
            </table>

            {showValidation && !isSelectionComplete && (
              <div className="variant-selection-banner" role="alert" style={{ marginBottom: 14 }}>
                <AlertCircle size={16} />
                <span>
                  Please select <strong>{missingGroups.map((g) => g.label).join(', ')}</strong> before proceeding.
                </span>
              </div>
            )}

            {/* Quantity + Actions (No Prices / No Checkout) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: '#0F172A' }}>Quantity:</span>
              <div className="rfq-qty-controls">
                <button
                  type="button"
                  className="rfq-qty-btn"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="rfq-qty-input"
                  aria-label="Product quantity"
                />
                <button
                  type="button"
                  className="rfq-qty-btn"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={handleAddToCart}
                style={{ flex: 1, minWidth: 160, justifyContent: 'center' }}
              >
                <ShoppingCart size={17} />
                <span>{inExactVariantCart ? `Add ${qty} More of Variant` : 'Add to Cart'}</span>
              </button>

              <Link
                to={`/enquiry?product=${encodeURIComponent(enquiryString)}`}
                onClick={handleGuardedAction}
                className="btn-danger"
                style={{ flex: 1, minWidth: 160 }}
              >
                <Mail size={17} />
                <span>Request Quotation</span>
              </Link>

              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
                onClick={handleGuardedAction}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ width: 'auto', padding: '11px 16px' }}
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                className={`btn-outline ${isCompared ? 'active' : ''}`}
                onClick={() => toggleCompare(product.id)}
                style={{ padding: '11px 14px', fontSize: 13.5 }}
              >
                {isCompared ? <Check size={16} /> : <Scale size={16} />}
                <span>{isCompared ? 'In Compare' : 'Compare'}</span>
              </button>

              {categoryDownload && (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => downloadDocument(categoryDownload)}
                  style={{ padding: '11px 14px', fontSize: 13.5 }}
                >
                  <FileDown size={16} />
                  <span>Datasheet</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: 36 }}>
            <h2 style={{ fontSize: 21, fontWeight: 800, color: '#0B356E', marginBottom: 16 }}>
              Related {category.name} Products
            </h2>
            <div className="cards-grid-4">
              {relatedProducts.map((rel) => (
                <Link key={rel.id} to={`/product/${rel.id}`} className="catalogue-card">
                  <img src={rel.image} alt={rel.name} className="catalogue-card-img" />
                  <div className="catalogue-card-title">{rel.name}</div>
                  <div className="catalogue-card-meta">{rel.wattage}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
