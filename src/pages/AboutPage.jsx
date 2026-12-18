import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Zap, Building2, ArrowRight, ArrowUpRight, Store, Briefcase } from 'lucide-react';

// Set your official N-SINE Industries domain URL here when live (e.g. 'https://www.nsineindustries.com')
const NSINE_WEBSITE_URL = '';

export function AboutPage({ mode = 'about' }) {
  const isCompany = mode === 'company';
  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">{isCompany ? 'Company' : 'About us'}</span>
        </nav>

        <h1 className="page-title">{isCompany ? 'Company' : 'About us'}</h1>
        <p className="page-subtitle">
          {isCompany
            ? 'Our business divisions, retail & wholesale operations'
            : 'Company profile & business introduction'}
        </p>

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
            SINDHU Electricals &amp; Smart Home Solutions supplies dependable electrical products, lighting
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
              Founded with a strong background in electrical engineering and a passion for
              entrepreneurship, Sindhu Electricals was established to simplify product selection and
              provide complete solutions under one roof. Our journey is driven by technical
              expertise, fair pricing, customer trust and long-term relationships.
            </p>
          </div>

          <div className="surface-panel">
            <ShieldCheck size={26} color="#0B356E" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
              Vision &amp; Mission
            </h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: '0 0 10px' }}>
              Our Vision is to become a leading and trusted destination for electrical, plumbing
              and smart home solutions across India.
            </p>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
              Our Mission is to deliver quality products, innovative solutions, expert technical
              guidance and reliable services at competitive prices, while building lasting
              relationships with our customers and business partners.
            </p>
          </div>

          <div className="surface-panel">
            <Building2 size={26} color="#0B356E" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
              Who We Serve
            </h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
              We serve homeowners, electricians, plumbers, farmers, builders, architects,
              contractors, retailers, dealers and industrial customers. From individual product
              requirements and home construction to bulk material supply and project-based
              solutions, we support customers at every stage.
            </p>
          </div>
        </div>

        {/* Our Business Divisions */}
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
            Our Business Divisions
          </h2>
          <div className="cards-grid-2" style={{ gap: 18 }}>
            <div className="surface-panel" style={{ borderTop: '3px solid #0B356E' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Store size={24} color="#0B356E" />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#0B356E',
                    background: '#EEF5FD',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  Retail &amp; Services
                </span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
                SINDHU ELECTRICALS &amp; SMART HOME SOLUTIONS
              </h3>
              <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Providing complete electrical, plumbing, sanitary, agricultural and smart home
                solutions with personalised product selection, technical guidance, installation
                support and after-sales services.
              </p>
            </div>

            <div className="surface-panel" style={{ borderTop: '3px solid #FFCF25' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Briefcase size={24} color="#0B356E" />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#0B356E',
                    background: '#FEF9C3',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  Wholesale &amp; Distribution
                </span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0B356E', marginBottom: 8 }}>
                SINDHU ELECTRICALS AND POWER SOLUTIONS
              </h3>
              <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Supporting retailers, dealers, contractors and project buyers through wholesale
                supply, product distribution, bulk procurement and dedicated business support.
              </p>
            </div>
          </div>
        </div>

        {/* Our Group of Companies */}
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
            Our Group of Companies
          </h2>
          <div
            className="surface-panel"
            style={{ borderTop: '3px solid #0B356E', display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: '#0B356E', margin: '0 0 4px' }}>
                N-SINE Industries Pvt. Ltd.
              </h3>
              <div style={{ fontSize: 14, fontStyle: 'italic', fontWeight: 600, color: '#475569' }}>
                Engineering &amp; Manufacturing Division of N-SINE Group of Industries
              </div>
            </div>

            <p style={{ fontSize: 14.5, color: '#334155', lineHeight: 1.65, margin: 0 }}>
              N-SINE Industries Pvt. Ltd. specializes in electrical control panels, power
              distribution systems and customized electrical engineering solutions for industrial,
              commercial and infrastructure applications. We are committed to engineering
              excellence, innovation, quality, safety and reliability.
            </p>

            <div style={{ fontSize: 15, fontWeight: 800, color: '#0B356E' }}>
              Engineering Excellence. Powering the Future.
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                flexWrap: 'wrap',
                padding: '16px 20px',
                borderRadius: 12,
                background: 'linear-gradient(90deg, #eff6ff 0%, #f8fbff 100%)',
                border: '1px solid #dbe8f8',
              }}
            >
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: '#0B356E', marginBottom: 4 }}>
                  Explore N-SINE Industries
                </div>
                <div style={{ fontSize: 13.5, color: '#475569' }}>
                  Discover our manufacturing capabilities, products and engineering solutions.
                </div>
              </div>

              {NSINE_WEBSITE_URL ? (
                <a
                  href={NSINE_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ borderRadius: 999 }}
                >
                  <span>Visit Website</span>
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <Link
                  to="/enquiry?product=N-SINE+Industries+Pvt.+Ltd.+(Engineering+%26+Manufacturing)"
                  className="btn-primary"
                  style={{ borderRadius: 999 }}
                >
                  <span>Visit Website</span>
                  <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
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
