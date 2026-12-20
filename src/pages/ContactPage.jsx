import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, MessageCircle, Mail, Clock, MapPin, Truck, ExternalLink } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { CONTACT_INFO } from '../data/catalogue';
import { DeliveryCheckResultBanner, useDeliveryChecker } from '../components/DeliveryLocationChecker';

export function ContactPage() {
  const [checkAddress, setCheckAddress] = useState('');
  const deliveryChecker = useDeliveryChecker(checkAddress);
  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Contact us</span>
        </nav>

        <h1 className="page-title">Contact us</h1>
        <p className="page-subtitle">Get in touch for product availability, bulk quotes, or technical support</p>

        <div className="home-lower-grid" style={{ marginTop: 0 }}>
          <EnquiryForm />

          <div className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0B356E', margin: 0 }}>
              Direct Contact Details
            </h2>

            <a
              href={`tel:${CONTACT_INFO.phone1.replace(/\s+/g, '')}`}
              style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}
            >
              <span className="contact-icon-circle" style={{ width: 38, height: 38 }}>
                <Phone size={18} />
              </span>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Phone</div>
                <div style={{ fontWeight: 700, color: '#0F172A' }}>{CONTACT_INFO.phone1}</div>
              </div>
            </a>

            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}
            >
              <span className="contact-icon-circle whatsapp" style={{ width: 38, height: 38 }}>
                <MessageCircle size={18} />
              </span>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>WhatsApp</div>
                <div style={{ fontWeight: 700, color: '#0F172A' }}>{CONTACT_INFO.whatsapp}</div>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}
            >
              <span className="contact-icon-circle" style={{ width: 38, height: 38 }}>
                <Mail size={18} />
              </span>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Email</div>
                <div style={{ fontWeight: 700, color: '#0F172A' }}>{CONTACT_INFO.email}</div>
              </div>
            </a>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="contact-icon-circle" style={{ width: 38, height: 38 }}>
                <Clock size={18} />
              </span>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Business Hours</div>
                <div style={{ fontWeight: 700, color: '#0F172A' }}>{CONTACT_INFO.hours}</div>
              </div>
            </div>

            <a
              href={CONTACT_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'flex', alignItems: 'flex-start', gap: 12, textDecoration: 'none' }}
            >
              <span className="contact-icon-circle" style={{ width: 38, height: 38, flexShrink: 0, marginTop: 2 }}>
                <MapPin size={18} />
              </span>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Showroom Location</div>
                <div style={{ fontWeight: 700, color: '#0F172A', lineHeight: 1.45 }}>
                  {CONTACT_INFO.fullCompanyName}, {CONTACT_INFO.address}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0B356E', marginTop: 3 }}>
                  Open in Google Maps &rarr;
                </div>
              </div>
            </a>

            <div className="delivery-policy-callout">
              <div className="delivery-policy-callout-head">
                <Truck size={17} color="#0B356E" />
                <span>Delivery Policy (100 km Radius)</span>
              </div>
              <div className="delivery-policy-callout-body">
                <strong>Within 100 km:</strong> Free Delivery from our Khammam showroom.
                <br />
                <strong>After 100 km:</strong> Not eligible for free delivery (standard transport charges apply).
              </div>
            </div>
          </div>
        </div>

        {/* Store Location & Interactive Google Map */}
        <section id="store-location" className="surface-panel store-location-section">
          <div className="store-location-header">
            <div>
              <div className="store-location-eyebrow">Visit Our Showroom</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0B356E', margin: '4px 0 6px' }}>
                {CONTACT_INFO.fullCompanyName}
              </h2>
              <p style={{ fontSize: 14, color: '#334155', margin: 0, lineHeight: 1.55 }}>
                {CONTACT_INFO.address}
              </p>
            </div>
            <a
              href={CONTACT_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{ flexShrink: 0 }}
            >
              <MapPin size={16} />
              <span>Directions on Google Maps</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="delivery-radius-grid">
            <div className="delivery-zone-card is-free">
              <div className="delivery-zone-title">Before / Within 100 km</div>
              <div className="delivery-zone-desc">
                <strong>Free Delivery</strong> across Khammam &amp; nearby towns within 100 km of Warangal X Road.
              </div>
            </div>
            <div className="delivery-zone-card is-paid">
              <div className="delivery-zone-title">After 100 km</div>
              <div className="delivery-zone-desc">
                <strong>Not Free Delivery</strong> — transport / carrier charges apply beyond 100 km radius.
              </div>
            </div>
          </div>

          <div className="delivery-checker-box">
            <label htmlFor="contactDeliveryInput" className="delivery-checker-box-label">
              Check Free Delivery Availability for Your Address or Pincode
            </label>
            <div className="delivery-checker-row">
              <input
                id="contactDeliveryInput"
                type="text"
                className="delivery-checker-input"
                placeholder="Enter your village, city, area or 6-digit pincode"
                value={checkAddress}
                onChange={(e) => setCheckAddress(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    deliveryChecker.runCheck();
                  }
                }}
              />
              <button
                type="button"
                className="delivery-check-btn"
                onClick={() => deliveryChecker.runCheck()}
              >
                Check Delivery
              </button>
            </div>
            <DeliveryCheckResultBanner
              checking={deliveryChecker.checking}
              result={deliveryChecker.result}
            />
          </div>

          <div className="contact-map-frame">
            <iframe
              title="Sindhu Electricals Showroom Location - Khammam"
              src={CONTACT_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </div>
  );
}
