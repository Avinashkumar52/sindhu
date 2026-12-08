import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function EnquiryForm({ initialProduct = '', submitLabel = 'Submit enquiry' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: initialProduct ? `Enquiry regarding: ${initialProduct}` : '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-card" style={{ textAlign: 'center', padding: '42px 24px' }}>
        <CheckCircle2 size={46} color="#16A34A" style={{ marginBottom: 12 }} />
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
          Enquiry Received
        </h2>
        <p style={{ fontSize: 14.5, color: '#475569', maxWidth: 460, margin: '0 auto 20px' }}>
          Thank you, <strong>{formData.fullName}</strong>. Our team at SINDHU Electricals &amp; Power
          Solutions will reach out to you shortly on <strong>{formData.phone}</strong>.
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setSubmitted(false);
            setFormData({ fullName: '', phone: '', email: '', message: '' });
          }}
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          type="text"
          required
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
        />
      </div>

      <div className="form-field">
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          type="tel"
          required
          placeholder="+91 XXXXX XXXXX"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </div>

      <div className="form-field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          required
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>

      <div className="form-field">
        <label htmlFor="message">Product / message</label>
        <textarea
          id="message"
          rows={4}
          required
          placeholder="Tell us the product name, wattage/rating, or quantity required..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px 24px' }}>
        {submitLabel}
      </button>
    </form>
  );
}
