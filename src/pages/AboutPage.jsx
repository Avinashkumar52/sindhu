import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Zap, Building2, ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">About us</span>
        </nav>

        <h1 className="page-title">About us</h1>
        <p className="page-subtitle">Company profile &amp; business introduction</p>

        <div
          className="surface-panel"
          style={{
            background: 'linear-gradient(125deg, #EEF5FD 0%, #DCEBFB 100%)',
            padding: '38px 32px',
            marginBottom: 24,
          }}
        >
          <h2 style={{ fontSize: 30, fontWeight: 800, color: '#0B356E', marginBottom: 10 }}>
            Powering everyday spaces
          </h2>
          <p style={{ fontSize: 15.5, color: '#334155', maxWidth: 680, margin: 0, lineHeight: 1.65 }}>
            SINDHU Electricals &amp; Power Solutions supplies dependable electrical products, lighting
            systems, wires, cables, switchgear, and home appliances for residential, commercial, and
            industrial projects.
          </p>
        </div>

        <div className="cards-grid-3" style={{ marginBottom: 28 }}>
          <div className="surface-panel">
            <Zap size={26} color="#0B356E" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
              Our Story
            </h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
              Built on technical product knowledge and dependable sourcing, we help homeowners,
              electricians, contractors, and facility teams find the right electrical components
              without guesswork.
            </p>
          </div>

          <div className="surface-panel">
            <ShieldCheck size={26} color="#0B356E" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
              Vision &amp; Mission
            </h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
              To deliver safe, energy-efficient, and standards-compliant power and lighting solutions
              backed by responsive enquiry support and transparent guidance.
            </p>
          </div>

          <div className="surface-panel">
            <Building2 size={26} color="#0B356E" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
              Who We Serve
            </h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
              From individual home renovations to commercial offices, retail showrooms, and
              industrial facilities requiring bulk switchgear and cabling.
            </p>
          </div>
        </div>

        <Link to="/contact" className="btn-primary">
          <span>Contact Our Team</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
