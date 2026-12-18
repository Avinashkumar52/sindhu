import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  ClipboardList,
  MessageCircle,
  CheckCircle2,
  FileDown,
} from 'lucide-react';
import { useRfq } from '../context/RfqContext';
import { downloadEnquiryListPdf, sendEnquiryPdfViaWhatsApp } from '../utils/downloadHelper';
import { TermsConsentBox } from './TermsConsentBox';

export function EnquiryCartWidget() {
  const {
    rfqItems,
    totalUnits,
    isDrawerOpen,
    addPulseKey,
    toastMessage,
    openDrawer,
    closeDrawer,
    updateRfqQuantity,
    removeRfqItem,
  } = useRfq();

  const [isClicking, setIsClicking] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [waNotice, setWaNotice] = useState('');
  const navigate = useNavigate();

  // Trigger gentle bounce + badge pop when a product is added
  useEffect(() => {
    if (addPulseKey === 0) return;
    setIsBouncing(true);
    const t = setTimeout(() => setIsBouncing(false), 550);
    return () => clearTimeout(t);
  }, [addPulseKey]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const handleCartClick = () => {
    setIsClicking(true);
    setRippleKey((k) => k + 1);
    setTimeout(() => setIsClicking(false), 400);
    openDrawer();
  };

  const handleWhatsAppWithPdf = () => {
    if (!termsAccepted) return;
    const res = sendEnquiryPdfViaWhatsApp(rfqItems);
    if (res.mode === 'popup_blocked') {
      setWaNotice(
        <span>
          PDF <strong>{res.filename}</strong> downloaded. Popup blocked —{' '}
          <a href={res.waUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: '#0B356E' }}>
            Open WhatsApp Chat
          </a>{' '}
          and attach the PDF.
        </span>
      );
    } else {
      setWaNotice(`Downloaded ${res.filename} & opened SINDHU WhatsApp — please attach the PDF in chat.`);
    }
    setTimeout(() => setWaNotice(''), 7000);
  };

  return (
    <>
      {/* Minimal Add-to-Cart Toast Notification */}
      {toastMessage && (
        <div className="enquiry-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="#16A34A" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Rounded-Square Enquiry Cart Button (shown when products are added) */}
      {rfqItems.length > 0 && (
        <button
          type="button"
          onClick={handleCartClick}
          className={`enquiry-cart-btn ${isClicking ? 'is-clicking' : ''} ${
            isBouncing ? 'is-bouncing' : ''
          }`}
          aria-label={`Open enquiry cart with ${totalUnits} items`}
          aria-expanded={isDrawerOpen}
        >
          {rippleKey > 0 && <span key={rippleKey} className="enquiry-cart-ripple" />}
          <ShoppingCart size={24} strokeWidth={2.1} color="#123D79" />
          <span
            key={`badge-${addPulseKey}`}
            className={`enquiry-cart-badge ${isBouncing ? 'is-popping' : ''}`}
          >
            {totalUnits}
          </span>
        </button>
      )}

      {/* Enquiry Cart Drawer (Right-side on Desktop/Tablet, Bottom Sheet on Mobile) */}
      {isDrawerOpen && (
        <div
          className="enquiry-drawer-backdrop"
          onClick={closeDrawer}
          role="presentation"
        >
          <aside
            className="enquiry-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry Cart"
          >
            <div className="enquiry-drawer-handle" aria-hidden="true" />

            <div className="enquiry-drawer-header">
              <div>
                <h2>Enquiry Cart</h2>
                <p>
                  {rfqItems.length} {rfqItems.length === 1 ? 'product' : 'products'} • {totalUnits}{' '}
                  {totalUnits === 1 ? 'unit' : 'units'}
                </p>
              </div>
              <button
                type="button"
                className="enquiry-drawer-close"
                onClick={closeDrawer}
                aria-label="Close enquiry cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className="enquiry-drawer-body">
              {rfqItems.length === 0 ? (
                <div className="enquiry-drawer-empty">
                  <ShoppingCart size={36} color="#94A3B8" />
                  <p>Your enquiry cart is empty.</p>
                  <button type="button" className="btn-primary" onClick={closeDrawer}>
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="enquiry-drawer-list">
                  {rfqItems.map(({ product, quantity }) => (
                    <div key={product.id} className="enquiry-drawer-item">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="enquiry-drawer-item-img"
                      />
                      <div className="enquiry-drawer-item-info">
                        <Link
                          to={`/product/${product.id}`}
                          onClick={closeDrawer}
                          className="enquiry-drawer-item-name"
                        >
                          {product.name}
                        </Link>
                        <div className="enquiry-drawer-item-meta">{product.wattageOptions}</div>

                        <div className="enquiry-drawer-item-actions">
                          <div className="rfq-qty-controls">
                            <button
                              type="button"
                              className="rfq-qty-btn"
                              onClick={() => updateRfqQuantity(product.id, quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                            >
                              <Minus size={13} />
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={quantity}
                              onChange={(e) => updateRfqQuantity(product.id, e.target.value)}
                              className="rfq-qty-input"
                              aria-label={`Quantity of ${product.name}`}
                            />
                            <button
                              type="button"
                              className="rfq-qty-btn"
                              onClick={() => updateRfqQuantity(product.id, quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <button
                            type="button"
                            className="enquiry-drawer-remove"
                            onClick={() => removeRfqItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {rfqItems.length > 0 && (
              <div className="enquiry-drawer-footer">
                <TermsConsentBox
                  checked={termsAccepted}
                  onChange={setTermsAccepted}
                  onNavigateFull={closeDrawer}
                  compact
                />

                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => downloadEnquiryListPdf(rfqItems)}
                >
                  <FileDown size={16} />
                  <span>Download Product List (PDF)</span>
                </button>

                <button
                  type="button"
                  className="btn-outline"
                  disabled={!termsAccepted}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    opacity: termsAccepted ? 1 : 0.5,
                    cursor: termsAccepted ? 'pointer' : 'not-allowed',
                  }}
                  onClick={() => {
                    if (!termsAccepted) return;
                    closeDrawer();
                    navigate('/rfq');
                  }}
                >
                  <ClipboardList size={16} />
                  <span>Request Quotation</span>
                </button>

                <button
                  type="button"
                  disabled={!termsAccepted}
                  onClick={handleWhatsAppWithPdf}
                  className="btn-whatsapp"
                  style={{
                    border: 'none',
                    opacity: termsAccepted ? 1 : 0.5,
                    cursor: termsAccepted ? 'pointer' : 'not-allowed',
                  }}
                >
                  <MessageCircle size={16} />
                  <span>Send PDF on WhatsApp</span>
                </button>

                {waNotice && (
                  <div style={{ fontSize: 12, color: '#15803d', fontWeight: 600, textAlign: 'center' }}>
                    {waNotice}
                  </div>
                )}

                <button
                  type="button"
                  className="btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={closeDrawer}
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
