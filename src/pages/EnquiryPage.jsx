import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';

export function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const productName = searchParams.get('product') || '';

  return (
    <div className="page-container">
      <div className="container" style={{ maxWidth: 780 }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Product enquiry</span>
        </nav>

        <h1 className="page-title">Product enquiry</h1>
        <p className="page-subtitle">
          Submit your customer requirements — our team will respond with pricing and availability
        </p>

        <EnquiryForm initialProduct={productName} />
      </div>
    </div>
  );
}
