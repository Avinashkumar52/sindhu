import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CheckCircle2,
  Send,
  FileDown,
  MessageCircle,
  UserCheck,
  ArrowRight,
  ArrowLeft,
  Check,
  MapPin,
  Truck,
} from 'lucide-react';
import { PRODUCTS, BRANDS, CONTACT_INFO } from '../data/catalogue';
import { useRfq } from '../context/RfqContext';
import { downloadEnquiryListPdf, sendEnquiryPdfViaWhatsApp } from '../utils/downloadHelper';
import { TermsConsentBox } from '../components/TermsConsentBox';
import { ResilientImage } from '../components/ResilientImage';
import { ProductVariantSelector, useProductVariantState } from '../components/ProductVariantSelector';

const WITHIN_100KM_CITIES = [
  'khammam', 'wyra', 'madhira', 'yellandu', 'kusumanchi', 'nelakondapalli',
  'tallada', 'konijerla', 'enkoor', 'julurpadu', 'kothagudem', 'palvancha',
  'sathupalli', 'kodad', 'suryapet', 'thorrur', 'mahabubabad', 'tiruvuru',
  'huzurnagar', 'jaggayyapeta', 'garidepally', 'kalluru', 'aswaraopeta',
  'dornakal', 'garla', 'chintakani', 'bonakal', 'penuballi', 'vemsoor',
];

const OVER_100KM_CITIES = [
  'hyderabad', 'secunderabad', 'warangal', 'hanamkonda', 'hanumakonda',
  'vijayawada', 'bhadrachalam', 'nalgonda', 'miryalaguda', 'karimnagar',
  'guntur', 'rajahmundry', 'visakhapatnam', 'vizag', 'nizamabad',
  'bengaluru', 'bangalore', 'chennai', 'mumbai', 'pune', 'delhi',
];

function evaluateDeliveryCityStatus(cityInput) {
  const c = String(cityInput || '').trim().toLowerCase();
  if (!c) {
    return {
      tone: 'neutral',
      text: 'Free delivery within 100 km of Warangal X Road, Khammam. After 100 km, free delivery is not available (transport charges apply).',
    };
  }
  if (WITHIN_100KM_CITIES.some((t) => c.includes(t))) {
    return {
      tone: 'free',
      text: `Eligible for Free Delivery — within 100 km radius of our Khammam showroom.`,
    };
  }
  if (OVER_100KM_CITIES.some((t) => c.includes(t))) {
    return {
      tone: 'paid',
      text: `Beyond 100 km from Khammam — not eligible for free delivery (standard transport charges apply).`,
    };
  }
  return {
    tone: 'neutral',
    text: `Within 100 km of Khammam: Free Delivery. Beyond 100 km: standard transport charges apply.`,
  };
}

const CUSTOMER_DRAFT_KEY = 'sindhu_cart_customer_v1';

const DEFAULT_CUSTOMER = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectType: 'Residential',
  city: '',
  notes: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatProductSpecSummary(product) {
  if (!product) return '';
  const opts = product.wattageOptions;
  const formattedOpts = Array.isArray(opts) ? opts.filter(Boolean).join(' • ') : opts;
  const brand = BRANDS.find((b) => b.id === product.brandId)?.name;
  return [brand, formattedOpts || product.wattage, product.color].filter(Boolean).join(' • ');
}

function validateCustomerAndTerms(customer, termsAccepted) {
  const next = {};
  if (!customer.fullName.trim()) {
    next.fullName = 'Full name is mandatory.';
  }
  const digits = customer.phone.replace(/\D/g, '');
  if (!customer.phone.trim()) {
    next.phone = 'Phone / WhatsApp number is mandatory.';
  } else if (digits.length < 10) {
    next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }
  if (!customer.email.trim()) {
    next.email = 'Email address is mandatory.';
  } else if (!EMAIL_RE.test(customer.email.trim())) {
    next.email = 'Please enter a valid email address.';
  }
  if (!termsAccepted) {
    next.terms = 'Please read and agree to the Terms & Conditions before sending your quotation.';
  }
  return next;
}

function loadCustomerDraft() {
  try {
    const raw = sessionStorage.getItem(CUSTOMER_DRAFT_KEY);
    if (raw) {
      return { ...DEFAULT_CUSTOMER, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CUSTOMER;
}

export function CartPage() {
  const {
    rfqItems,
    totalUnits,
    addRfqItem,
    updateRfqQuantity,
    updateRfqSpecNote,
    removeRfqItem,
    clearRfq,
  } = useRfq();

  const [activeStep, setActiveStep] = useState(1);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [addQty, setAddQty] = useState(1);
  const quickAddProduct = PRODUCTS.find((p) => p.id === selectedProductId) || null;
  const quickAddVariants = useProductVariantState(quickAddProduct);
  const [customer, setCustomer] = useState(loadCustomerDraft);
  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState(null);
  const [waStatus, setWaStatus] = useState(null);

  const contactSectionRef = useRef(null);
  const fieldRefs = {
    fullName: useRef(null),
    phone: useRef(null),
    email: useRef(null),
    terms: useRef(null),
  };

  useEffect(() => {
    try {
      sessionStorage.setItem(CUSTOMER_DRAFT_KEY, JSON.stringify(customer));
    } catch {
      // ignore storage errors
    }
  }, [customer]);

  // Ensure if cart becomes empty, return safely to Step 1
  useEffect(() => {
    if (rfqItems.length === 0 && !submittedQuote && activeStep !== 1) {
      setActiveStep(1);
    }
  }, [rfqItems.length, submittedQuote, activeStep]);

  const goToStep = (step) => {
    if (step === 2 && rfqItems.length === 0) return;
    if (step !== 3) {
      setSubmittedQuote(null);
      setWaStatus(null);
    }
    setActiveStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFieldChange = (field, value) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleTermsChange = (accepted) => {
    setTermsAccepted(accepted);
    if (accepted && errors.terms) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.terms;
        return next;
      });
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!selectedProductId) return;
    if (quickAddProduct && !quickAddVariants.validateAndMark()) return;
    addRfqItem(selectedProductId, Math.max(1, Number(addQty) || 1), quickAddProduct ? {
      variantKey: quickAddVariants.resolved.variantKey,
      variantSummary: quickAddVariants.resolved.variantSummary,
      selectedVariants: quickAddVariants.selections,
      selectedModelNumber: quickAddVariants.resolved.resolvedModelNumber,
      selectedImage: quickAddVariants.resolved.resolvedImage,
    } : null);
    setSelectedProductId('');
    setAddQty(1);
  };

  const focusFirstError = (validationErrors) => {
    const firstKey = ['fullName', 'phone', 'email', 'terms'].find((k) => validationErrors[k]);
    const target = firstKey ? fieldRefs[firstKey]?.current : contactSectionRef.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof target.focus === 'function' && firstKey !== 'terms') {
        target.focus({ preventScroll: true });
      }
    }
  };

  const prepareValidQuote = () => {
    if (rfqItems.length === 0) return null;
    const validationErrors = validateCustomerAndTerms(customer, termsAccepted);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstError(validationErrors);
      return null;
    }
    setErrors({});
    const refId = `RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleanCustomer = {
      ...customer,
      fullName: customer.fullName.trim(),
      phone: customer.phone.trim(),
      email: customer.email.trim(),
      company: customer.company.trim(),
      city: customer.city.trim(),
      notes: customer.notes.trim(),
    };
    return {
      refId,
      customer: cleanCustomer,
      items: rfqItems.map((i) => ({
        name: i.product.name,
        modelNumber: i.selectedModelNumber || i.product.modelNumber,
        wattage: i.product.wattage,
        wattageOptions: i.product.wattageOptions,
        variantSummary: i.variantSummary || '',
        quantity: i.quantity,
        specNote: i.specNote,
      })),
      totalUnits,
    };
  };

  const handleSubmitQuotation = (e) => {
    e.preventDefault();
    const quote = prepareValidQuote();
    if (!quote) return;
    setWaStatus(null);
    setSubmittedQuote(quote);
    setActiveStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendWhatsAppQuotation = () => {
    const quote = prepareValidQuote();
    if (!quote) return;
    const res = sendEnquiryPdfViaWhatsApp(quote.items, {
      ...quote.customer,
      refId: quote.refId,
    });
    setWaStatus(res);
    setSubmittedQuote(quote);
    setActiveStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentStep = submittedQuote ? 3 : activeStep;

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Enquiry Cart &amp; Quotation</span>
        </nav>

        <div className="cart-page-header">
          <div>
            <h1 className="page-title" style={{ marginBottom: 4 }}>
              Enquiry Cart &amp; Quotation
            </h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>
              Follow the steps in order: review your products, enter your contact details, and send your quotation
            </p>
          </div>
          <Link to="/collection" className="btn-outline">
            <span>Continue Browsing</span>
          </Link>
        </div>

        {/* Order-Wise Stepper Bar */}
        <div className="cart-steps-bar" role="tablist" aria-label="Quotation progress steps">
          <button
            type="button"
            role="tab"
            aria-selected={currentStep === 1}
            onClick={() => goToStep(1)}
            className={`cart-step cart-step-btn ${
              currentStep === 1 ? 'is-active' : currentStep > 1 || rfqItems.length > 0 ? 'is-done' : ''
            }`}
          >
            <span className="cart-step-num">
              {currentStep > 1 ? <Check size={13} strokeWidth={3} /> : '1'}
            </span>
            <span>Review Cart ({rfqItems.length} {rfqItems.length === 1 ? 'item' : 'items'})</span>
          </button>

          <ChevronRight size={16} className="cart-step-sep" aria-hidden="true" />

          <button
            type="button"
            role="tab"
            aria-selected={currentStep === 2}
            disabled={rfqItems.length === 0}
            onClick={() => goToStep(2)}
            className={`cart-step cart-step-btn ${
              currentStep === 2 ? 'is-active' : currentStep === 3 ? 'is-done' : ''
            }`}
          >
            <span className="cart-step-num">
              {currentStep === 3 ? <Check size={13} strokeWidth={3} /> : '2'}
            </span>
            <span>Customer Contact Details</span>
          </button>

          <ChevronRight size={16} className="cart-step-sep" aria-hidden="true" />

          <div
            className={`cart-step ${currentStep === 3 ? 'is-active' : ''}`}
            aria-current={currentStep === 3 ? 'step' : undefined}
          >
            <span className="cart-step-num">3</span>
            <span>Send Quotation</span>
          </div>
        </div>

        {/* STEP 3: Quotation Submitted / Sent Confirmation */}
        {currentStep === 3 && submittedQuote ? (
          <div className="cart-shell-wide">
            <div className="form-card" style={{ textAlign: 'center', padding: '36px 28px' }}>
              <CheckCircle2 size={48} color="#16A34A" style={{ marginBottom: 12 }} />
              <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0B356E', margin: '0 0 6px' }}>
                {waStatus ? 'Quotation PDF Ready & WhatsApp Opened' : 'Quotation Request Submitted'}
              </h2>
              <p style={{ fontSize: 14.5, color: '#475569', margin: '0 auto 20px', maxWidth: 560 }}>
                Reference <strong>{submittedQuote.refId}</strong> has been prepared for{' '}
                <strong>{submittedQuote.customer.fullName}</strong> ({submittedQuote.customer.phone}).
              </p>

              {waStatus && (
                <div
                  style={{
                    marginBottom: 20,
                    padding: '12px 16px',
                    borderRadius: 10,
                    background: waStatus.mode === 'popup_blocked' ? '#FEF3C7' : '#ECFDF5',
                    border: `1px solid ${waStatus.mode === 'popup_blocked' ? '#F59E0B' : '#A7F3D0'}`,
                    color: waStatus.mode === 'popup_blocked' ? '#92400E' : '#065F46',
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  {waStatus.pdfError ? (
                    `WhatsApp chat opened, but PDF download failed (${waStatus.pdfError}). Please retry "Download Quotation PDF" below.`
                  ) : waStatus.mode === 'popup_blocked' ? (
                    <span>
                      PDF <strong>{waStatus.filename}</strong> downloaded! Your browser blocked the WhatsApp popup —{' '}
                      <a
                        href={waStatus.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: 'underline', fontWeight: 800, color: '#0B356E' }}
                      >
                        click here to open SINDHU Electricals WhatsApp chat ({CONTACT_INFO.whatsapp})
                      </a>{' '}
                      and attach the PDF.
                    </span>
                  ) : (
                    <span>
                      PDF <strong>{waStatus.filename}</strong> downloaded and SINDHU Electricals WhatsApp chat opened — please attach the downloaded PDF in the chat.
                    </span>
                  )}
                </div>
              )}

              <div className="cart-confirm-grid">
                <div className="cart-confirm-box">
                  <div className="cart-confirm-heading">Customer Contact Details</div>
                  <div className="cart-confirm-meta">
                    <div><strong>Name:</strong> {submittedQuote.customer.fullName}</div>
                    <div><strong>Phone / WhatsApp:</strong> {submittedQuote.customer.phone}</div>
                    <div><strong>Email:</strong> {submittedQuote.customer.email}</div>
                    {submittedQuote.customer.company && (
                      <div><strong>Company / Project:</strong> {submittedQuote.customer.company}</div>
                    )}
                    <div><strong>Requirement Type:</strong> {submittedQuote.customer.projectType}</div>
                    {submittedQuote.customer.city && (
                      <div><strong>Delivery City:</strong> {submittedQuote.customer.city}</div>
                    )}
                    {submittedQuote.customer.notes && (
                      <div><strong>Notes:</strong> {submittedQuote.customer.notes}</div>
                    )}
                  </div>
                </div>

                <div className="cart-confirm-box">
                  <div className="cart-confirm-heading">
                    Requested Products ({submittedQuote.items.length} {submittedQuote.items.length === 1 ? 'product' : 'products'} • {submittedQuote.totalUnits} total units)
                  </div>
                  <table className="specs-table" style={{ margin: 0 }}>
                    <thead>
                      <tr>
                        <th style={{ width: '10%' }}>#</th>
                        <th style={{ width: '44%' }}>Product</th>
                        <th style={{ width: '16%' }}>Qty</th>
                        <th style={{ width: '30%' }}>Spec / Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submittedQuote.items.map((item, idx) => (
                        <tr key={idx}>
                          <td>{idx + 1}</td>
                          <td>
                            <div>{item.name}</div>
                            {item.modelNumber && (
                              <div style={{ fontSize: 11.5, color: '#64748B' }}>Model: {item.modelNumber}</div>
                            )}
                          </td>
                          <td>{item.quantity}</td>
                          <td>{[item.variantSummary, item.specNote].filter(Boolean).join(' • ') || item.wattage || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 22 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    downloadEnquiryListPdf(submittedQuote.items, {
                      ...submittedQuote.customer,
                      refId: submittedQuote.refId,
                    })
                  }
                >
                  <FileDown size={16} />
                  <span>Download Quotation PDF</span>
                </button>
                <button
                  type="button"
                  className="btn-whatsapp"
                  style={{ width: 'auto', border: 'none', cursor: 'pointer', padding: '11px 18px' }}
                  onClick={() => {
                    const res = sendEnquiryPdfViaWhatsApp(submittedQuote.items, {
                      ...submittedQuote.customer,
                      refId: submittedQuote.refId,
                    });
                    setWaStatus(res);
                  }}
                >
                  <MessageCircle size={16} />
                  <span>Send PDF on WhatsApp</span>
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => goToStep(2)}
                >
                  <ArrowLeft size={15} />
                  <span>Edit Contact Details</span>
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setSubmittedQuote(null);
                    setWaStatus(null);
                    clearRfq();
                    setActiveStep(1);
                  }}
                >
                  Start Fresh Cart
                </button>
              </div>
            </div>
          </div>
        ) : rfqItems.length === 0 ? (
          /* Empty Cart State */
          <div className="cart-shell-wide">
            <div className="surface-panel" style={{ textAlign: 'center', padding: '44px 20px' }}>
              <ShoppingCart size={44} color="#94A3B8" style={{ marginBottom: 12 }} />
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0B356E', margin: '0 0 8px' }}>
                Your Enquiry Cart is Empty
              </h2>
              <p style={{ fontSize: 14.5, color: '#64748B', maxWidth: 460, margin: '0 auto 20px' }}>
                Add electrical products from our catalogue or select a product below to prepare your quotation.
              </p>

              <form onSubmit={handleAddProduct} className="cart-add-bar" style={{ maxWidth: 640, margin: '0 auto 20px' }}>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  aria-label="Select product to add to cart"
                  className="cart-select-product"
                >
                  <option value="">+ Select a product to add...</option>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.wattage})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="1"
                  value={addQty}
                  onChange={(e) => setAddQty(e.target.value)}
                  aria-label="Quantity"
                  className="cart-add-qty-input"
                />
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!selectedProductId}
                  style={{ padding: '9px 16px', fontSize: 13.5, opacity: selectedProductId ? 1 : 0.55 }}
                >
                  <Plus size={15} />
                  <span>Add to Cart</span>
                </button>
              </form>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/collection" className="btn-primary">
                  Browse All Products
                </Link>
                <Link to="/categories" className="btn-outline">
                  Explore Categories
                </Link>
              </div>
            </div>
          </div>
        ) : currentStep === 1 ? (
          /* STEP 1: Ordered Product List */
          <div className="cart-shell-wide">
            <div className="surface-panel">
              <div className="panel-header" style={{ marginBottom: 14 }}>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', margin: 0 }}>
                  Step 1: Review Selected Products ({rfqItems.length}{' '}
                  {rfqItems.length === 1 ? 'product' : 'products'} • {totalUnits}{' '}
                  {totalUnits === 1 ? 'unit' : 'units'})
                </h2>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={clearRfq}
                  style={{ padding: '6px 12px', fontSize: 12.5 }}
                >
                  <Trash2 size={14} />
                  <span>Clear Cart</span>
                </button>
              </div>

              {/* Add another product */}
              <form onSubmit={handleAddProduct} className="cart-add-bar" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <select
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    aria-label="Select product to add to quotation"
                    className="cart-select-product"
                  >
                    <option value="">+ Add another product...</option>
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.wattage})
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    value={addQty}
                    onChange={(e) => setAddQty(e.target.value)}
                    aria-label="Quantity"
                    className="cart-add-qty-input"
                  />

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={!selectedProductId}
                    style={{ padding: '9px 16px', fontSize: 13.5, opacity: selectedProductId ? 1 : 0.55 }}
                  >
                    <Plus size={15} />
                    <span>Add</span>
                  </button>
                </div>

                {quickAddProduct && quickAddVariants.schema.groups.length > 0 && (
                  <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #DCE7F5' }}>
                    <ProductVariantSelector
                      product={quickAddProduct}
                      schema={quickAddVariants.schema}
                      selections={quickAddVariants.selections}
                      onChange={quickAddVariants.handleSelectChange}
                      showValidation={quickAddVariants.showValidation}
                    />
                  </div>
                )}
              </form>

              {/* Ordered Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rfqItems.map((entry, index) => {
                  const { product, quantity, specNote, variantSummary, cartItemKey } = entry;
                  const itemKey = cartItemKey || product.id;
                  return (
                  <div key={itemKey} className="rfq-item-row">
                    <span className="cart-item-index" aria-label={`Item ${index + 1}`}>
                      {index + 1}
                    </span>

                    <ResilientImage src={product.image} alt={product.name} className="rfq-item-img" />

                    <div style={{ flex: 1, minWidth: 180 }}>
                      <Link
                        to={`/product/${product.id}`}
                        style={{ fontWeight: 700, fontSize: 14.5, color: '#0B356E' }}
                      >
                        {product.name}
                      </Link>
                      {product.modelNumber && (
                        <div style={{ fontSize: 11.5, color: '#475569', fontWeight: 600, marginTop: 2 }}>
                          Model: {product.modelNumber}
                        </div>
                      )}
                      {variantSummary && (
                        <div className="cart-variant-pill">{variantSummary}</div>
                      )}
                      <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                        {formatProductSpecSummary(product)}
                      </div>
                      <input
                        type="text"
                        placeholder="Optional extra note (e.g. site reference or packing preference)"
                        value={specNote}
                        onChange={(e) => updateRfqSpecNote(itemKey, e.target.value)}
                        style={{
                          marginTop: 7,
                          width: '100%',
                          padding: '6px 10px',
                          borderRadius: 6,
                          border: '1px solid #CBD5E1',
                          fontSize: 12.5,
                          background: '#FFFFFF',
                        }}
                      />
                    </div>

                    <div className="rfq-qty-controls">
                      <button
                        type="button"
                        className="rfq-qty-btn"
                        onClick={() => updateRfqQuantity(itemKey, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => updateRfqQuantity(itemKey, e.target.value)}
                        className="rfq-qty-input"
                        aria-label={`Quantity for ${product.name}`}
                      />
                      <button
                        type="button"
                        className="rfq-qty-btn"
                        onClick={() => updateRfqQuantity(itemKey, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="compare-remove-btn"
                      style={{ position: 'static' }}
                      onClick={() => removeRfqItem(itemKey)}
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  );
                })}

                <div className="cart-summary-bar">
                  <span>Total Line Items: {rfqItems.length}</span>
                  <span>Total Units: {totalUnits}</span>
                </div>

                <div className="cart-step1-actions">
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => downloadEnquiryListPdf(rfqItems, customer)}
                  >
                    <FileDown size={16} />
                    <span>Download Product List (PDF)</span>
                  </button>

                  <button
                    type="button"
                    className="btn-primary"
                    style={{ padding: '12px 24px', fontSize: 15 }}
                    onClick={() => goToStep(2)}
                  >
                    <span>Next: Enter Contact Details</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* STEP 2: Customer Contact Details & Send Quotation */
          <div className="cart-shell-narrow">
            {/* Compact Order Summary Strip */}
            <div className="cart-order-strip">
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: '#0B356E' }}>
                  Step 1 Summary: {rfqItems.length} {rfqItems.length === 1 ? 'Product' : 'Products'} • {totalUnits}{' '}
                  {totalUnits === 1 ? 'Unit' : 'Units'}
                </div>
                <div style={{ fontSize: 12.5, color: '#475569', marginTop: 2 }}>
                  {rfqItems
                    .map(
                      (i, idx) =>
                        `${idx + 1}. ${i.product.name}${i.variantSummary ? ` [${i.variantSummary}]` : ''} (×${i.quantity})`
                    )
                    .join('  •  ')}
                </div>
              </div>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '7px 14px', fontSize: 13, flexShrink: 0 }}
                onClick={() => goToStep(1)}
              >
                <ArrowLeft size={14} />
                <span>Edit Cart Items</span>
              </button>
            </div>

            <form
              id="cart-contact-section"
              ref={contactSectionRef}
              className="form-card"
              onSubmit={handleSubmitQuotation}
              noValidate
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span className="cart-contact-icon" aria-hidden="true">
                  <UserCheck size={18} />
                </span>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0B356E', margin: 0 }}>
                  Step 2: Customer Contact Details
                </h2>
              </div>
              <p style={{ fontSize: 13.5, color: '#475569', margin: '0 0 16px', lineHeight: 1.45 }}>
                Please enter your contact details before sending your quotation. Fields marked{' '}
                <span style={{ color: '#DC2626', fontWeight: 700 }}>*</span> are mandatory.
              </p>

              <div className="form-field">
                <label htmlFor="cartFullName">
                  1. Full name <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  ref={fieldRefs.fullName}
                  id="cartFullName"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="Enter your full name"
                  value={customer.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  style={errors.fullName ? { borderColor: '#DC2626' } : undefined}
                />
                {errors.fullName && (
                  <div className="form-field-error">{errors.fullName}</div>
                )}
              </div>

              <div className="cart-two-col-fields">
                <div className="form-field">
                  <label htmlFor="cartPhone">
                    2. Phone / WhatsApp number <span style={{ color: '#DC2626' }}>*</span>
                  </label>
                  <input
                    ref={fieldRefs.phone}
                    id="cartPhone"
                    type="tel"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="+91 XXXXX XXXXX"
                    value={customer.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    style={errors.phone ? { borderColor: '#DC2626' } : undefined}
                  />
                  {errors.phone && (
                    <div className="form-field-error">{errors.phone}</div>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="cartEmail">
                    3. Email address <span style={{ color: '#DC2626' }}>*</span>
                  </label>
                  <input
                    ref={fieldRefs.email}
                    id="cartEmail"
                    type="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    value={customer.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    style={errors.email ? { borderColor: '#DC2626' } : undefined}
                  />
                  {errors.email && (
                    <div className="form-field-error">{errors.email}</div>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="cartCompany">4. Company / Project name (Optional)</label>
                <input
                  id="cartCompany"
                  type="text"
                  placeholder="Optional company, contractor, or project name"
                  value={customer.company}
                  onChange={(e) => handleFieldChange('company', e.target.value)}
                />
              </div>

              <div className="cart-two-col-fields">
                <div className="form-field">
                  <label htmlFor="cartSegment">5. Requirement Type (Optional)</label>
                  <select
                    id="cartSegment"
                    value={customer.projectType}
                    onChange={(e) => handleFieldChange('projectType', e.target.value)}
                    className="cart-select-input"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Contractor / Bulk">Contractor / Bulk</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="cartCity">6. Delivery City (Optional)</label>
                  <input
                    id="cartCity"
                    type="text"
                    placeholder="e.g. Khammam, Wyra, Suryapet, Hyderabad"
                    value={customer.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                  />
                  {(() => {
                    const deliveryEval = evaluateDeliveryCityStatus(customer.city);
                    return (
                      <div className={`cart-delivery-hint is-${deliveryEval.tone}`}>
                        <Truck size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{deliveryEval.text}</span>
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="cart-store-banner">
                <MapPin size={15} color="#0B356E" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Showroom:</strong> {CONTACT_INFO.fullCompanyName}, {CONTACT_INFO.address}{' '}
                  <a href={CONTACT_INFO.mapUrl} target="_blank" rel="noreferrer" style={{ color: '#0B356E', fontWeight: 700, textDecoration: 'underline' }}>
                    View Map
                  </a>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="cartNotes">7. Additional requirements / delivery timeline (Optional)</label>
                <textarea
                  id="cartNotes"
                  rows={3}
                  placeholder="Preferred brands, delivery schedule, or special instructions..."
                  value={customer.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                />
              </div>

              <div ref={fieldRefs.terms} style={{ marginBottom: 16 }}>
                <TermsConsentBox checked={termsAccepted} onChange={handleTermsChange} />
                {errors.terms && (
                  <div className="form-field-error" style={{ marginTop: 6 }}>
                    {errors.terms}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  onClick={handleSendWhatsAppQuotation}
                  className="btn-whatsapp"
                  style={{
                    border: 'none',
                    cursor: 'pointer',
                    padding: '13px 18px',
                    fontSize: 15,
                  }}
                >
                  <MessageCircle size={17} />
                  <span>Send Quotation PDF on WhatsApp</span>
                </button>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '13px 18px',
                    fontSize: 15,
                  }}
                >
                  <Send size={16} />
                  <span>
                    Submit Quotation Request ({rfqItems.length} {rfqItems.length === 1 ? 'Item' : 'Items'})
                  </span>
                </button>

                <button
                  type="button"
                  className="btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => goToStep(1)}
                >
                  <ArrowLeft size={15} />
                  <span>Back to Step 1: Review Cart</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
