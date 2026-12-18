import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  ClipboardList,
  CheckCircle2,
  Send,
  FileDown,
  MessageCircle,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalogue';
import { useRfq } from '../context/RfqContext';
import { downloadEnquiryListPdf, sendEnquiryPdfViaWhatsApp } from '../utils/downloadHelper';
import { TermsConsentBox } from '../components/TermsConsentBox';

export function RfqPage() {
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

  const [customer, setCustomer] = useState({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    projectType: 'Residential',
    city: '',
    notes: '',
  });
  const [submittedQuote, setSubmittedQuote] = useState(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [waStatus, setWaStatus] = useState(null);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!selectedProductId) return;
    addRfqItem(selectedProductId, Math.max(1, Number(addQty) || 1));
    setSelectedProductId('');
    setAddQty(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rfqItems.length === 0 || !termsAccepted) return;
    const refId = `RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedQuote({
      refId,
      customer: { ...customer },
      items: rfqItems.map((i) => ({
        name: i.product.name,
        modelNumber: i.product.modelNumber,
        wattage: i.product.wattage,
        quantity: i.quantity,
        specNote: i.specNote,
      })),
      totalUnits,
    });
  };

  if (submittedQuote) {
    return (
      <div className="page-container">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="form-card" style={{ textAlign: 'center', padding: '38px 28px' }}>
            <CheckCircle2 size={48} color="#16A34A" style={{ marginBottom: 12 }} />
            <h1 style={{ fontSize: 26, fontWeight: 800, color: '#0B356E', marginBottom: 6 }}>
              Quotation Request Submitted
            </h1>
            <p style={{ fontSize: 14.5, color: '#475569', margin: '0 auto 20px', maxWidth: 520 }}>
              Reference <strong>{submittedQuote.refId}</strong> has been recorded for{' '}
              <strong>{submittedQuote.customer.fullName}</strong> ({submittedQuote.customer.phone}).
              Our sales team will prepare your custom quotation shortly.
            </p>

            <div
              style={{
                textAlign: 'left',
                background: '#F8FBFF',
                border: '1px solid #DCE7F5',
                borderRadius: 12,
                padding: 18,
                marginBottom: 22,
              }}
            >
              <div style={{ fontWeight: 800, color: '#0B356E', marginBottom: 10 }}>
                Requested Items ({submittedQuote.items.length} products • {submittedQuote.totalUnits} total units)
              </div>
              <table className="specs-table" style={{ margin: 0 }}>
                <thead>
                  <tr>
                    <th style={{ width: '50%' }}>Product</th>
                    <th style={{ width: '20%' }}>Quantity</th>
                    <th style={{ width: '30%' }}>Spec / Variant Note</th>
                  </tr>
                </thead>
                <tbody>
                  {submittedQuote.items.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>{item.specNote || item.wattage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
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
                  clearRfq();
                }}
              >
                Create New RFQ
              </button>
              <Link to="/categories" className="btn-outline">
                Continue Browsing
              </Link>
            </div>

            {waStatus && (
              <div
                style={{
                  marginTop: 16,
                  padding: '12px 16px',
                  borderRadius: 10,
                  background: waStatus.mode === 'popup_blocked' ? '#FEF3C7' : '#ECFDF5',
                  border: `1px solid ${waStatus.mode === 'popup_blocked' ? '#F59E0B' : '#A7F3D0'}`,
                  color: waStatus.mode === 'popup_blocked' ? '#92400E' : '#065F46',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                {waStatus.pdfError
                  ? `WhatsApp chat opened, but PDF download failed (${waStatus.pdfError}). You can retry "Download Quotation PDF".`
                  : waStatus.mode === 'popup_blocked'
                  ? (
                    <span>
                      PDF <strong>{waStatus.filename}</strong> downloaded! Your browser blocked the WhatsApp popup —{' '}
                      <a
                        href={waStatus.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: 'underline', fontWeight: 800, color: '#0B356E' }}
                      >
                        click here to open SINDHU Electricals WhatsApp chat
                      </a>{' '}
                      and attach the PDF.
                    </span>
                  )
                  : (
                    <span>
                      PDF <strong>{waStatus.filename}</strong> downloaded and SINDHU Electricals WhatsApp chat opened — please attach the downloaded PDF in the chat.
                    </span>
                  )}
              </div>
            )}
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
          <span className="current">Request for Quotation (RFQ)</span>
        </nav>

        <h1 className="page-title">Request for Quotation (RFQ)</h1>
        <p className="page-subtitle">
          Select multiple products, enter required quantities, and submit your project requirements for a custom quote
        </p>

        <div className="rfq-layout">
          {/* Left: Product Selection & Quantities */}
          <div className="surface-panel">
            <div className="panel-header" style={{ marginBottom: 14 }}>
              <h3>Selected Products ({rfqItems.length})</h3>
              {rfqItems.length > 0 && (
                <button type="button" className="btn-outline" onClick={clearRfq}>
                  <Trash2 size={14} />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Add Product Bar */}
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
                <span>Add</span>
              </button>
            </form>

            {rfqItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '36px 16px', color: '#64748B' }}>
                <ClipboardList size={38} color="#94A3B8" style={{ marginBottom: 10 }} />
                <p style={{ margin: '0 0 14px', fontSize: 14 }}>
                  No products in your quotation list yet. Use the selector above or browse our catalogue.
                </p>
                <Link to="/categories" className="btn-primary">
                  Browse Products
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rfqItems.map(({ product, quantity, specNote }) => (
                  <div key={product.id} className="rfq-item-row">
                    <img src={product.image} alt={product.name} className="rfq-item-img" />

                    <div style={{ flex: 1, minWidth: 160 }}>
                      <Link
                        to={`/product/${product.id}`}
                        style={{ fontWeight: 700, fontSize: 14.5, color: '#0B356E' }}
                      >
                        {product.name}
                      </Link>
                      <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                        {product.wattageOptions}
                      </div>
                      <input
                        type="text"
                        placeholder="Optional variant/wattage note (e.g. 18W Warm White)"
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
                        aria-label="Decrease quantity"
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
                        aria-label="Increase quantity"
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
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#0B356E',
                  }}
                >
                  <span>Total Line Items: {rfqItems.length}</span>
                  <span>Total Units: {totalUnits}</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Customer Requirements Form */}
          <form className="form-card" onSubmit={handleSubmit}>
            <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', marginBottom: 16 }}>
              Your Requirements
            </h2>

            <div className="form-field">
              <label htmlFor="rfqName">Full name *</label>
              <input
                id="rfqName"
                type="text"
                required
                placeholder="Enter your name"
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="rfqCompany">Company / Project name</label>
              <input
                id="rfqCompany"
                type="text"
                placeholder="Optional company or contractor name"
                value={customer.company}
                onChange={(e) => setCustomer({ ...customer, company: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="rfqPhone">Phone / WhatsApp number *</label>
              <input
                id="rfqPhone"
                type="tel"
                required
                placeholder="+91 XXXXX XXXXX"
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="rfqEmail">Email address *</label>
              <input
                id="rfqEmail"
                type="email"
                required
                placeholder="you@example.com"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-field">
                <label htmlFor="rfqSegment">Requirement Type</label>
                <select
                  id="rfqSegment"
                  value={customer.projectType}
                  onChange={(e) => setCustomer({ ...customer, projectType: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 8,
                    border: '1px solid #CBD5E1',
                    background: '#F3F7FD',
                    fontSize: 14,
                  }}
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Contractor / Bulk">Contractor / Bulk</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="rfqCity">Delivery City</label>
                <input
                  id="rfqCity"
                  type="text"
                  placeholder="e.g. Hyderabad"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="rfqNotes">Additional requirements / delivery timeline</label>
              <textarea
                id="rfqNotes"
                rows={3}
                placeholder="Preferred brands, delivery schedule, or special instructions..."
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
              />
            </div>

            <div style={{ marginBottom: 14 }}>
              <TermsConsentBox
                checked={termsAccepted}
                onChange={setTermsAccepted}
              />
            </div>

            <button
              type="button"
              className="btn-primary"
              disabled={rfqItems.length === 0}
              onClick={() => downloadEnquiryListPdf(rfqItems, customer)}
              style={{
                width: '100%',
                justifyContent: 'center',
                marginBottom: 10,
                opacity: rfqItems.length === 0 ? 0.55 : 1,
                cursor: rfqItems.length === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              <FileDown size={16} />
              <span>Download Product List (PDF)</span>
            </button>

            <button
              type="submit"
              className="btn-danger"
              disabled={rfqItems.length === 0 || !termsAccepted}
              style={{
                width: '100%',
                opacity: rfqItems.length === 0 || !termsAccepted ? 0.5 : 1,
                cursor: rfqItems.length === 0 || !termsAccepted ? 'not-allowed' : 'pointer',
              }}
            >
              <Send size={16} />
              <span>Submit Quotation Request ({rfqItems.length} Items)</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
