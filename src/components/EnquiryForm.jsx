import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/catalogue';

const buildWhatsappUrl = (data) => {
  const companyWhatsapp = CONTACT_INFO.whatsapp.replace(/[^0-9]/g, '') || '917386014400';
  const text = [
    '*New Enquiry — SINDHU Electricals & Smart Home Solutions*',
    '',
    `Full Name: ${data.fullName.trim()}`,
    `Phone Number: ${data.phone.trim()}`,
    `Email Address: ${data.email.trim()}`,
    `Product / Message: ${data.message.trim()}`,
  ].join('\n');
  return `https://wa.me/${companyWhatsapp}?text=${encodeURIComponent(text)}`;
};

export function EnquiryForm({ initialProduct = '', submitLabel = 'Submit enquiry' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: initialProduct ? `Enquiry regarding: ${initialProduct}` : '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);

  const validate = (data) => {
    const next = {};
    if (!data.fullName.trim()) {
      next.fullName = 'Full name is mandatory.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (!data.phone.trim()) {
      next.phone = 'Phone number is mandatory.';
    } else if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!data.email.trim()) {
      next.email = 'Email address is mandatory.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim()) {
      next.message = 'Product / message is mandatory.';
    }
    return next;
  };

  const handleFieldChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (errors[field]) {
      const nextErrors = { ...errors };
      delete nextErrors[field];
      setErrors(nextErrors);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const url = buildWhatsappUrl(formData);
    setWaUrl(url);
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    setPopupBlocked(!popup || popup.closed || typeof popup.closed === 'undefined');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-card" style={{ textAlign: 'center', padding: '42px 24px' }}>
        <CheckCircle2 size={46} color="#16A34A" style={{ marginBottom: 12 }} />
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
          Enquiry Received
        </h2>
        <p style={{ fontSize: 14.5, color: '#475569', maxWidth: 460, margin: '0 auto 14px' }}>
          Thank you, <strong>{formData.fullName}</strong>. Your enquiry message is ready on
          WhatsApp for <strong>{CONTACT_INFO.whatsapp}</strong>, and our team will reach out to
          you shortly on <strong>{formData.phone}</strong>.
        </p>
        {popupBlocked && (
          <p style={{ fontSize: 13, color: '#B45309', fontWeight: 600, maxWidth: 460, margin: '0 auto 16px' }}>
            Your browser blocked the automatic popup. Tap &ldquo;Open WhatsApp Chat&rdquo; below to send your message directly.
          </p>
        )}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              style={{ width: 'auto', padding: '11px 20px' }}
            >
              <MessageCircle size={17} />
              <span>Open WhatsApp Chat</span>
            </a>
          )}
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setSubmitted(false);
              setErrors({});
              setWaUrl('');
              setPopupBlocked(false);
              setFormData({ fullName: '', phone: '', email: '', message: '' });
            }}
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <p style={{ fontSize: 12.5, color: '#64748B', margin: '0 0 14px', fontWeight: 600 }}>
        Fields marked <span style={{ color: '#DC2626' }}>*</span> are mandatory
      </p>

      <div className="form-field">
        <label htmlFor="fullName">
          Full name <span style={{ color: '#DC2626' }}>*</span>
        </label>
        <input
          id="fullName"
          type="text"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.fullName)}
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={(e) => handleFieldChange('fullName', e.target.value)}
          style={errors.fullName ? { borderColor: '#DC2626' } : undefined}
        />
        {errors.fullName && (
          <div style={{ color: '#DC2626', fontSize: 12.5, marginTop: 5, fontWeight: 600 }}>
            {errors.fullName}
          </div>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="phone">
          Phone number <span style={{ color: '#DC2626' }}>*</span>
        </label>
        <input
          id="phone"
          type="tel"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.phone)}
          placeholder="+91 XXXXX XXXXX"
          value={formData.phone}
          onChange={(e) => handleFieldChange('phone', e.target.value)}
          style={errors.phone ? { borderColor: '#DC2626' } : undefined}
        />
        {errors.phone && (
          <div style={{ color: '#DC2626', fontSize: 12.5, marginTop: 5, fontWeight: 600 }}>
            {errors.phone}
          </div>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="email">
          Email address <span style={{ color: '#DC2626' }}>*</span>
        </label>
        <input
          id="email"
          type="email"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          style={errors.email ? { borderColor: '#DC2626' } : undefined}
        />
        {errors.email && (
          <div style={{ color: '#DC2626', fontSize: 12.5, marginTop: 5, fontWeight: 600 }}>
            {errors.email}
          </div>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="message">
          Product / message <span style={{ color: '#DC2626' }}>*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us the product name, wattage/rating, or quantity required..."
          value={formData.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          style={errors.message ? { borderColor: '#DC2626' } : undefined}
        />
        {errors.message && (
          <div style={{ color: '#DC2626', fontSize: 12.5, marginTop: 5, fontWeight: 600 }}>
            {errors.message}
          </div>
        )}
      </div>

      <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px 24px' }}>
        {submitLabel}
      </button>
    </form>
  );
}
