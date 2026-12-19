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
} from 'lucide-react';
import { PRODUCTS, BRANDS, CONTACT_INFO } from '../data/catalogue';
import { useRfq } from '../context/RfqContext';
import { downloadEnquiryListPdf, sendEnquiryPdfViaWhatsApp } from '../utils/downloadHelper';
import { TermsConsentBox } from '../components/TermsConsentBox';
import { ResilientImage } from '../components/ResilientImage';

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
  const parts = [brand, formattedOpts || product.wattage, product.color].filter(Boolean);
  return parts.join(' • ');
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

  const [selectedProductId, setSelectedProductId] = useState('');
  const [addQty, setAddQty] = useState(1);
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
    addRfqItem(selectedProductId, Math.max(1, Number(addQty) || 1));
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
        modelNumber: i.product.modelNumber,
        wattage: i.product.wattage,
        wattageOptions: i.product.wattageOptions,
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactReady =
    Boolean(customer.fullName.trim()) &&
    customer.phone.replace(/\D/g, '').length >= 10 &&
    EMAIL_RE.test(customer.email.trim());

  if (submittedQuote) {
    return (
      <div className="page-container">
        <div className="container" style={{ maxWidth: 860 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <button
              type="button"
              onClick={() => {
                setSubmittedQuote(null);
                setWaStatus(null);
              }}
              style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer', font: 'inherit' }}
            >
              Enquiry Cart
            </button>
            <ChevronRight size={14} />
            <span className="current">Quotation Ready</span>
          </nav>

          <div className="form-card" style={{ textAlign: 'center', padding: '36px 28px' }}>
            <CheckCircle2 size={48} color="#16A34A" style={{ marginBottom: 12 }} />
            <h1 style={{ fontSize: 25, fontWeight: 800, color: '#0B356E', marginBottom: 6 }}>
              {waStatus ? 'Quotation PDF Ready & WhatsApp Opened' : 'Quotation Request Submitted'}
            </h1>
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
                  Requested Products ({submittedQuote.items.length} products • {submittedQuote.totalUnits} total units)
                </div>
                <table className="specs-table" style={{ margin: 0 }}>
                  <thead>
                    <tr>
                      <th style={{ width: '50%' }}>Product</th>
                      <th style={{ width: '18%' }}>Qty</th>
                      <th style={{ width: '32%' }}>Spec / Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedQuote.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>{item.specNote || item.wattage || '-'}</td>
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
                onClick={() => {
                  setSubmittedQuote(null);
                  setWaStatus(null);
                }}
              >
                <ArrowLeft size={15} />
                <span>Back to Cart &amp; Edit</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setSubmittedQuote(null);
                  setWaStatus(null);
                  clearRfq();
                }}
              >
                Start Fresh Cart
              </button>
              <Link to="/collection" className="btn-outline">
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
              Review your selected products, fill in your customer contact details, and send your quotation via PDF or WhatsApp
            </p>
          </div>
          <Link to="/collection" className="btn-outline">
            <span>Continue Browsing</span>
          </Link>
        </div>

        {/* Visual Step Bar */}
        <div className="cart-steps-bar" aria-label="Quotation progress steps">
          <div className={`cart-step ${rfqItems.length > 0 ? 'is-done' : 'is-active'}`}>
            <span className="cart-step-num">1</span>
            <span>Review Cart ({rfqItems.length} {rfqItems.length === 1 ? 'item' : 'items'})</span>
          </div>
          <ChevronRight size={16} className="cart-step-sep" />
          <div className={`cart-step ${contactReady ? 'is-done' : rfqItems.length > 0 ? 'is-active' : ''}`}>
            <span className="cart-step-num">2</span>
            <span>Customer Contact Details</span>
          </div>
          <ChevronRight size={16} className="cart-step-sep" />
          <div className={`cart-step ${contactReady && termsAccepted && rfqItems.length > 0 ? 'is-active' : ''}`}>
            <span className="cart-step-num">3</span>
            <span>Send Quotation</span>
          </div>
        </div>

        {rfqItems.length === 0 ? (
          <div className="surface-panel" style={{ textAlign: 'center', padding: '44px 20px' }}>
            <ShoppingCart size={44} color="#94A3B8" style={{ marginBottom: 12 }} />
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0B356E', margin: '0 0 8px' }}>
              Your Enquiry Cart is Empty
            </h2>
            <p style={{ fontSize: 14.5, color: '#64748B', maxWidth: 460, margin: '0 auto 20px' }}>
              Add electrical products from our catalogue or select a product below to prepare your quotation.
            </p>

            <form
              onSubmit={handleAddProduct}
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                maxWidth: 620,
                margin: '0 auto 20px',
                padding: 12,
                background: '#F3F8FE',
                borderRadius: 10,
                border: '1px solid #DCE7F5',
              }}
            >
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                aria-label="Select product to add to cart"
                style={{
                  flex: 1,
                  minWidth: 200,
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  fontSize: 13.5,
                }}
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
                style={{
                  width: 78,
                  padding: '9px 10px',
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  fontSize: 13.5,
                }}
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
        ) : (
          <div className="rfq-layout">
            {/* Left Column: Selected Cart Items */}
            <div className="surface-panel">
              <div className="panel-header" style={{ marginBottom: 14 }}>
                <h3>
                  Selected Products ({rfqItems.length} {rfqItems.length === 1 ? 'product' : 'products'} • {totalUnits}{' '}
                  {totalUnits === 1 ? 'unit' : 'units'})
                </h3>
                <button type="button" className="btn-outline" onClick={clearRfq} style={{ padding: '6px 12px', fontSize: 12.5 }}>
                  <Trash2 size={14} />
                  <span>Clear Cart</span>
                </button>
              </div>

              {/* Quick Add Product Bar */}
              <form
                onSubmit={handleAddProduct}
                style={{
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                  marginBottom: 18,
                  padding: 12,
                  background: '#F3F8FE',
                  borderRadius: 10,
                  border: '1px solid #DCE7F5',
                }}
              >
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  aria-label="Select product to add to quotation"
                  style={{
                    flex: 1,
                    minWidth: 200,
                    padding: '9px 12px',
                    borderRadius: 8,
                    border: '1px solid #CBD5E1',
                    background: '#FFFFFF',
                    fontSize: 13.5,
                  }}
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
                  style={{
                    width: 78,
                    padding: '9px 10px',
                    borderRadius: 8,
                    border: '1px solid #CBD5E1',
                    background: '#FFFFFF',
                    fontSize: 13.5,
                  }}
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
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rfqItems.map(({ product, quantity, specNote }) => (
                  <div key={product.id} className="rfq-item-row">
                    <ResilientImage src={product.image} alt={product.name} className="rfq-item-img" />

                    <div style={{ flex: 1, minWidth: 160 }}>
                      <Link
                        to={`/product/${product.id}`}
                        style={{ fontWeight: 700, fontSize: 14.5, color: '#0B356E' }}
                      >
                        {product.name}
                      </Link>
                      <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                        {formatProductSpecSummary(product)}
                      </div>
                      <input
                        type="text"
                        placeholder="Optional variant / length / wattage note (e.g. 90 MTR, 18W)"
                        value={specNote}
                        onChange={(e) => updateRfqSpecNote(product.id, e.target.value)}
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
                        onClick={() => updateRfqQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => updateRfqQuantity(product.id, e.target.value)}
                        className="rfq-qty-input"
                        aria-label={`Quantity for ${product.name}`}
                      />
                      <button
                        type="button"
                        className="rfq-qty-btn"
                        onClick={() => updateRfqQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="compare-remove-btn"
                      style={{ position: 'static' }}
                      onClick={() => removeRfqItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}

                <div
                  style={{
                    marginTop: 6,
                    paddingTop: 12,
                    borderTop: '1px solid #E2E8F0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#0B356E',
                  }}
                >
                  <span>Total Line Items: {rfqItems.length}</span>
                  <span>Total Units: {totalUnits}</span>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ flex: 1, minWidth: 190, justifyContent: 'center' }}
                    onClick={() => downloadEnquiryListPdf(rfqItems, customer)}
                  >
                    <FileDown size={16} />
                    <span>Download Product List (PDF)</span>
                  </button>

                  <button
                    type="button"
                    className="btn-primary cart-mobile-jump-btn"
                    onClick={() => {
                      contactSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      fieldRefs.fullName.current?.focus({ preventScroll: true });
                    }}
                  >
                    <span>Enter Contact Details</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Customer Contact Details & Send Quotation */}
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
                <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', margin: 0 }}>
                  Customer Contact Details
                </h2>
              </div>
              <p style={{ fontSize: 13, color: '#475569', margin: '0 0 12px', lineHeight: 1.45 }}>
                Please share your contact details before sending your quotation. Fields marked{' '}
                <span style={{ color: '#DC2626', fontWeight: 700 }}>*</span> are mandatory.
              </p>

              <div className="form-field">
                <label htmlFor="cartFullName">
                  Full name <span style={{ color: '#DC2626' }}>*</span>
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

              <div className="form-field">
                <label htmlFor="cartPhone">
                  Phone / WhatsApp number <span style={{ color: '#DC2626' }}>*</span>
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
                  Email address <span style={{ color: '#DC2626' }}>*</span>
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

              <div className="form-field">
                <label htmlFor="cartCompany">Company / Project name</label>
                <input
                  id="cartCompany"
                  type="text"
                  placeholder="Optional company or contractor name"
                  value={customer.company}
                  onChange={(e) => handleFieldChange('company', e.target.value)}
                />
              </div>

              <div className="cart-two-col-fields">
                <div className="form-field">
                  <label htmlFor="cartSegment">Requirement Type</label>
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
                  <label htmlFor="cartCity">Delivery City</label>
                  <input
                    id="cartCity"
                    type="text"
                    placeholder="e.g. Khammam, Hyderabad"
                    value={customer.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="cartNotes">Additional requirements / delivery timeline</label>
                <textarea
                  id="cartNotes"
                  rows={3}
                  placeholder="Preferred brands, delivery schedule, or special instructions..."
                  value={customer.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                />
              </div>

              <div ref={fieldRefs.terms} style={{ marginBottom: 14 }}>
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
                  <span>Submit Quotation Request ({rfqItems.length} {rfqItems.length === 1 ? 'Item' : 'Items'})</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
