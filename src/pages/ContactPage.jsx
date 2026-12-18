import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, MessageCircle, Mail, Clock } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { CONTACT_INFO } from '../data/catalogue';

export function ContactPage() {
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
          </div>
        </div>
      </div>
    </div>
  );
}
