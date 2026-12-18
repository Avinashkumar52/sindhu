import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';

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

        <div style={{ maxWidth: 680 }}>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
