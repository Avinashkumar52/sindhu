import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Mail,
  Search,
  ChevronDown,
  Menu,
  X,
  Scale,
} from 'lucide-react';
import { BrandLogo } from './Logo';
import { SmartSearchBar } from './SmartSearchBar';
import { EnquiryCartWidget } from './EnquiryCartWidget';
import { CATEGORIES, CONTACT_INFO } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';

export function Layout({ children }) {
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { compareIds } = useCompare();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container">
          {/* Desktop Top Bar */}
          <div className="header-top">
            <Link to="/" aria-label="SINDHU Home">
              <BrandLogo />
            </Link>

            <div className="header-contacts">
              <a href={`tel:${CONTACT_INFO.phone1.replace(/\s+/g, '')}`} className="contact-pill">
                <span className="contact-icon-circle">
                  <Phone size={13} />
                </span>
                <span>{CONTACT_INFO.phone1}</span>
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="contact-pill"
              >
                <span className="contact-icon-circle whatsapp">
                  <MessageCircle size={13} />
                </span>
                <span>{CONTACT_INFO.whatsapp}</span>
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="contact-pill">
                <span className="contact-icon-circle">
                  <Mail size={13} />
                </span>
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Desktop Navigation Row */}
          <div className="header-nav-row">
            <nav className="nav-links" aria-label="Main navigation">
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Home
              </NavLink>

              <div
                className="nav-dropdown-wrapper"
                onMouseEnter={() => setCatMenuOpen(true)}
                onMouseLeave={() => setCatMenuOpen(false)}
              >
                <NavLink
                  to="/categories"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <span>Categories</span>
                  <ChevronDown size={15} />
                </NavLink>

                {catMenuOpen && (
                  <div className="nav-dropdown-menu">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/categories/${cat.id}`}
                        className="nav-dropdown-item"
                        onClick={() => setCatMenuOpen(false)}
                      >
                        <img src={cat.image} alt={cat.name} />
                        <span>{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {compareIds.length > 0 && (
                <NavLink to="/compare" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Compare ({compareIds.length})
                </NavLink>
              )}
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                About Us
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Contact Us
              </NavLink>
            </nav>

            <SmartSearchBar />
          </div>

          {/* Mobile Compact Header */}
          <div className="mobile-header-bar">
            <button
              type="button"
              className="mobile-icon-btn"
              onClick={() => {
                setMobileMenuOpen((v) => !v);
                setMobileSearchOpen(false);
              }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <BrandLogo compact />
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <a
                href={`tel:${CONTACT_INFO.phone1.replace(/\s+/g, '')}`}
                className="mobile-icon-btn"
                aria-label="Call SINDHU"
              >
                <Phone size={20} />
              </a>
              <button
                type="button"
                className="mobile-icon-btn"
                onClick={() => {
                  setMobileSearchOpen((v) => !v);
                  setMobileMenuOpen(false);
                }}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Smart Search Bar */}
        {mobileSearchOpen && (
          <div className="mobile-drawer">
            <SmartSearchBar
              autoFocus
              fullWidth
              onNavigate={() => setMobileSearchOpen(false)}
            />
          </div>
        )}

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <NavLink to="/" end className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/categories" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                All Categories
              </NavLink>
              {compareIds.length > 0 && (
                <NavLink to="/compare" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                  Product Comparison ({compareIds.length})
                </NavLink>
              )}
              <NavLink to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </NavLink>
              <NavLink to="/contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </NavLink>
              <NavLink to="/enquiry" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Product Enquiry
              </NavLink>
            </div>
          </div>
        )}
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <div className="floating-actions-dock">
        {compareIds.length > 0 && (
          <Link to="/compare" className="floating-compare-bar" style={{ position: 'static' }}>
            <Scale size={16} />
            <span>Compare ({compareIds.length})</span>
          </Link>
        )}
        <EnquiryCartWidget />
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <BrandLogo light />
              <p style={{ marginTop: 14, fontSize: 13.5, lineHeight: 1.6, color: '#cbd5e1' }}>
                Your trusted partner for residential, commercial, and industrial electrical products,
                lighting systems, wires, cables, and switchgear solutions.
              </p>
            </div>

            <div>
              <div className="footer-heading">Quick Links</div>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/categories">All Categories</Link></li>
                {compareIds.length > 0 && (
                  <li><Link to="/compare">Product Comparison ({compareIds.length})</Link></li>
                )}
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Top Categories</div>
              <ul className="footer-links">
                <li><Link to="/categories/fans">Fans</Link></li>
                <li><Link to="/categories/led-lighting">LED Lighting</Link></li>
                <li><Link to="/categories/wires">Wires &amp; Cables</Link></li>
                <li><Link to="/categories/switchgear-protection">Switchgear &amp; Protection</Link></li>
                <li><Link to="/categories/switches-fittings">Switches &amp; Fittings</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Get in Touch</div>
              <ul className="footer-links">
                <li>Phone: {CONTACT_INFO.phone1}</li>
                <li>WhatsApp: {CONTACT_INFO.whatsapp}</li>
                <li>Email: {CONTACT_INFO.email}</li>
                <li>{CONTACT_INFO.hours}</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SINDHU Electricals &amp; Power Solutions. All rights reserved.</span>
            <span>Product Enquiry Catalogue • Residential | Commercial | Industrial</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
