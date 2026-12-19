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
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, BRANDS, DOWNLOADS, CONTACT_INFO, findCategoryById, productMatchesCategory } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { downloadDocument } from '../utils/downloadHelper';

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
  const inRfq = rfqItems.some((i) => i.product.id === product.id);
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
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants && product.variants.length > 0 ? product.variants[0] : 'Standard'
  );
  const [qty, setQty] = useState(1);

  const colorEntries = product.colorImages ? Object.entries(product.colorImages) : null;
  const activeColorName =
    colorEntries?.find(([, url]) => galleryImages[activeThumb] === url)?.[0] || product.color;

  useEffect(() => {
    setActiveThumb(0);
    setSelectedVariant(
      product.variants && product.variants.length > 0 ? product.variants[0] : 'Standard'
    );
  }, [productId, product.variants]);

  const relatedProducts = PRODUCTS.filter(
    (p) => productMatchesCategory(p, category.id) && p.id !== product.id
  ).slice(0, 4);

  const whatsappMessage = encodeURIComponent(
    `Hello SINDHU Electricals, I would like to enquire about:\nProduct: ${product.name} (${product.modelNumber || 'Standard'})\nColour: ${activeColorName}\nVariant: ${selectedVariant}\nQuantity: ${qty}`
  );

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
              <img src={galleryImages[activeThumb]} alt={product.name} />
            </div>

            <div className="product-thumbs">
              {galleryImages.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`product-thumb-btn ${activeThumb === idx ? 'active' : ''}`}
                  onClick={() => setActiveThumb(idx)}
                  aria-label={`View angle ${idx + 1}`}
                >
                  <img src={src} alt={`${product.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
              <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0B356E', margin: 0 }}>
                {product.name}
              </h1>
              {product.modelNumber && (
                <span className="compare-wattage-pill">Model: {product.modelNumber}</span>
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

            {/* Cable Colour Selector (switches photo per wire colour) */}
            {colorEntries && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>
                  Cable Colour ({activeColorName})
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {colorEntries.map(([cName, cUrl]) => {
                    const idxMatch = galleryImages.indexOf(cUrl);
                    const isSelected = galleryImages[activeThumb] === cUrl;
                    return (
                      <button
                        key={cName}
                        type="button"
                        onClick={() => { if (idxMatch !== -1) setActiveThumb(idxMatch); }}
                        className={`filter-tab-btn ${isSelected ? 'active' : ''}`}
                        style={{ padding: '6px 12px', fontSize: 12.5 }}
                      >
                        {cName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Available Variants / Colours / Sizes */}
            {product.variants && product.variants.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>
                  Available Variants / Colours / Sizes
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`filter-tab-btn ${selectedVariant === variant ? 'active' : ''}`}
                      style={{ padding: '6px 12px', fontSize: 12.5 }}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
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
                <tr>
                  <th>Product Type</th>
                  <td>{product.productType}</td>
                </tr>
                <tr>
                  <th>Power Consumption</th>
                  <td>{product.powerConsumption}</td>
                </tr>
                <tr>
                  <th>Dimensions</th>
                  <td>{product.dimensions}</td>
                </tr>
                <tr>
                  <th>Warranty</th>
                  <td>{product.warranty}</td>
                </tr>
                <tr>
                  <th>Wattage / Rating Options</th>
                  <td>{product.wattageOptions}</td>
                </tr>
                <tr>
                  <th>Mounting Type</th>
                  <td>{product.mountingType}</td>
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
                onClick={() => addRfqItem(product.id, qty)}
                style={{ flex: 1, minWidth: 160, justifyContent: 'center' }}
              >
                <ShoppingCart size={17} />
                <span>{inRfq ? `Add ${qty} More to Cart` : 'Add to Cart'}</span>
              </button>

              <Link
                to={`/enquiry?product=${encodeURIComponent(`${product.name} (${selectedVariant}, Qty: ${qty})`)}`}
                className="btn-danger"
                style={{ flex: 1, minWidth: 160 }}
              >
                <Mail size={17} />
                <span>Request Quotation</span>
              </Link>

              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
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
