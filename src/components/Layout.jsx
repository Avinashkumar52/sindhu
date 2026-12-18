import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Mail,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  User,
  Heart,
  ShoppingCart,
  Trash2,
} from 'lucide-react';
import { BrandLogo } from './Logo';
import { SmartSearchBar } from './SmartSearchBar';
import { EnquiryCartWidget } from './EnquiryCartWidget';
import { CATEGORIES, CONTACT_INFO } from '../data/catalogue';
import { CUSTOMER_POLICIES, BUSINESS_LEGAL_POLICIES } from '../data/policiesData';
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';

const MEGA_MENUS = {
  fans: {
    title: 'Fans',
    to: '/fans',
    columns: [
      {
        heading: 'Orient Ceiling Series',
        items: [
          { label: 'Aero Series (BLDC Pro / IoT)', to: '/fans?series=Aero+Series' },
          { label: 'Energy Efficient BLDC Fans', to: '/fans?series=Energy+Efficient+BLDC+Fans' },
          { label: 'Vintage Fans', to: '/fans?series=Vintage+Fans' },
          { label: 'Decorative Fans', to: '/fans?series=Decorative+Fans' },
          { label: 'Classic Fans', to: '/fans?series=Classic+Fans' },
        ],
      },
      {
        heading: 'TPW & Ventilation',
        items: [
          { label: 'TPW Fans (Table / Pedestal / Wall)', to: '/fans?series=TPW+Fans' },
          { label: 'Exhaust Fans', to: '/fans?series=Exhaust+Fans' },
          { label: 'Industrial Fans', to: '/fans?series=Industrial+Fans' },
          { label: 'All Orient Fans (50 Models)', to: '/fans' },
        ],
      },
    ],
  },
  lights: {
    title: 'Lights',
    to: '/collection?category=Lights',
    columns: [
      {
        heading: 'LED Lighting',
        items: [
          { label: 'LED Bulbs', to: '/categories/led-lighting/led-bulbs' },
          { label: 'Panel Lights', to: '/categories/led-lighting/led-panel-lights' },
          { label: 'Downlights', to: '/categories/led-lighting/downlights' },
          { label: 'COB Lights', to: '/categories/led-lighting/cob-lights' },
          { label: 'Track & Spotlights', to: '/categories/led-lighting/spot-lights' },
        ],
      },
      {
        heading: 'Decorative & Outdoor',
        items: [
          { label: 'Chandeliers', to: '/categories/decorative-lighting/chandeliers' },
          { label: 'Pendant & Wall Lights', to: '/categories/decorative-lighting/pendant-lights' },
          { label: 'Street & Flood Lights', to: '/categories/outdoor-industrial-lighting/floodlights' },
          { label: 'High Bay Lights', to: '/categories/outdoor-industrial-lighting/highbay-lights' },
          { label: 'Solar Lights', to: '/categories/outdoor-industrial-lighting/solar-street-lights' },
        ],
      },
    ],
  },
  'home-wires': {
    title: 'Home Wires',
    to: '/collection?category=Home+Wires',
    isHomeWires: true,
    wireTypes: ['Fire Zero+', 'Eco Green+', 'Fire Zero', 'Eco Green'],
    lengths: ['45 MTR', '90 MTR', '180 MTR'],
    sizes: ['1.00 SQMM', '1.50 SQMM', '2.50 SQMM', '4.00 SQMM', '6.00 SQMM'],
  },
  'switch-gears': {
    title: 'Switch Gears',
    to: '/collection?category=Switch+Gears',
    columns: [
      {
        heading: 'Circuit Protection',
        items: [
          { label: 'MCB', to: '/categories/switchgear-protection/mcb' },
          { label: 'MCCB', to: '/categories/switchgear-protection/mccb' },
          { label: 'RCCB & RCBO', to: '/categories/switchgear-protection/rccb' },
          { label: 'Distribution Boards', to: '/categories/switchgear-protection/distribution-boards' },
          { label: 'Surge Protectors', to: '/categories/switchgear-protection/surge-protectors' },
        ],
      },
      {
        heading: 'Switches & Fittings',
        items: [
          { label: 'Modular Switches', to: '/categories/switches-fittings/modular-switches' },
          { label: 'Smart Switches', to: '/categories/switches-fittings/smart-switches' },
          { label: 'Sockets & USB Outlets', to: '/categories/switches-fittings/sockets' },
          { label: 'Fan Regulators', to: '/categories/switches-fittings/fan-regulators' },
        ],
      },
    ],
  },
  'water-heater': {
    title: 'Water Heater',
    to: '/collection?category=Water+Heater',
    columns: [
      {
        heading: 'Water Heating',
        items: [
          { label: 'Instant Water Heaters', to: '/categories/home-appliances/instant-water-heaters' },
          { label: 'Storage Water Heaters', to: '/categories/home-appliances/storage-water-heaters' },
          { label: 'Immersion Rods', to: '/categories/home-appliances/immersion-rods' },
        ],
      },
      {
        heading: 'Home Comfort',
        items: [
          { label: 'Air Coolers', to: '/categories/home-appliances/air-coolers' },
          { label: 'Air Conditioners', to: '/categories/home-appliances/air-conditioners' },
          { label: 'Voltage Stabilizers', to: '/categories/home-appliances/voltage-stabilizers' },
        ],
      },
    ],
  },
};

export function Layout({ children }) {
  const [activeMega, setActiveMega] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { compareIds } = useCompare();
  const { totalUnits, openDrawer, addRfqItem } = useRfq();
  const { wishlistIds, wishlistProducts, isWishlistOpen, openWishlist, closeWishlist, removeWishlist } = useWishlist();
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const hoverOpenTimeRef = useRef(0);

  const closeMega = () => setActiveMega(null);

  useEffect(() => {
    if (!activeMega) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveMega(null);
    };
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMega(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [activeMega]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        ref={headerRef}
        className="site-header"
        onMouseLeave={closeMega}
      >
        <div className="container">
          {/* Desktop Top Bar: Logo + Large Search + Account / Wishlist / Cart + Contacts */}
          <div className="header-top">
            <Link to="/" aria-label="SINDHU Home" onClick={closeMega}>
              <BrandLogo />
            </Link>

            <div className="header-top-search">
              <SmartSearchBar fullWidth />
            </div>

            <div className="header-actions-group">
              <div className="header-contacts-compact">
                <a href={`tel:${CONTACT_INFO.phone1.replace(/\s+/g, '')}`} className="contact-pill" title={CONTACT_INFO.phone1}>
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
                  title={`WhatsApp ${CONTACT_INFO.whatsapp}`}
                >
                  <span className="contact-icon-circle whatsapp">
                    <MessageCircle size={13} />
                  </span>
                </a>
              </div>

              <div className="header-icon-actions">
                <Link
                  to="/enquiry"
                  className="header-action-btn"
                  aria-label="User Account & Enquiries"
                  title="Enquiry Account"
                >
                  <User size={20} />
                </Link>

                <button
                  type="button"
                  className="header-action-btn"
                  onClick={openWishlist}
                  aria-label={`Open wishlist (${wishlistIds.length})`}
                  title="Wishlist"
                >
                  <Heart size={20} />
                  {wishlistIds.length > 0 && (
                    <span className="header-action-badge">{wishlistIds.length}</span>
                  )}
                </button>

                <button
                  type="button"
                  className="header-action-btn"
                  onClick={openDrawer}
                  aria-label={`Open enquiry cart (${totalUnits})`}
                  title="Enquiry Cart"
                >
                  <ShoppingCart size={20} />
                  {totalUnits > 0 && (
                    <span className="header-action-badge yellow">{totalUnits}</span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Sticky Navigation Row */}
          <div className="header-nav-row">
            <nav className="nav-links" aria-label="Main navigation">
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onMouseEnter={closeMega}>
                Home
              </NavLink>

              <button
                type="button"
                className={`nav-link ${activeMega === 'all-categories' ? 'active' : ''}`}
                aria-expanded={activeMega === 'all-categories'}
                aria-haspopup="true"
                onMouseEnter={() => {
                  if (activeMega !== 'all-categories') {
                    hoverOpenTimeRef.current = Date.now();
                    setActiveMega('all-categories');
                  }
                }}
                onClick={() => {
                  if (activeMega === 'all-categories' && Date.now() - hoverOpenTimeRef.current < 350) {
                    return;
                  }
                  setActiveMega((prev) => (prev === 'all-categories' ? null : 'all-categories'));
                }}
              >
                <span>All Categories</span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: activeMega === 'all-categories' ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 200ms ease',
                  }}
                />
              </button>

              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onMouseEnter={closeMega}>
                Company
              </NavLink>

              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onMouseEnter={closeMega}>
                Contact Us
              </NavLink>

              {compareIds.length > 0 && (
                <NavLink to="/compare" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onMouseEnter={closeMega}>
                  Compare ({compareIds.length})
                </NavLink>
              )}
            </nav>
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
              <button
                type="button"
                className="mobile-icon-btn"
                onClick={openWishlist}
                aria-label="Wishlist"
                style={{ position: 'relative' }}
              >
                <Heart size={20} />
                {wishlistIds.length > 0 && (
                  <span className="header-action-badge">{wishlistIds.length}</span>
                )}
              </button>
              <button
                type="button"
                className="mobile-icon-btn"
                onClick={openDrawer}
                aria-label="Cart"
                style={{ position: 'relative' }}
              >
                <ShoppingCart size={20} />
                {totalUnits > 0 && (
                  <span className="header-action-badge yellow">{totalUnits}</span>
                )}
              </button>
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

        {/* Interactive Mega Menu Dropdown for All Categories */}
        {activeMega === 'all-categories' && (
          <div className="mega-menu-panel">
            <div className="container">
              <div className="mega-wires-grid">
                <div className="mega-col">
                  <Link to="/fans" className="mega-col-title" onClick={closeMega}>
                    Fans
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?series=Aero+Series" onClick={closeMega}>Aero Series (BLDC Pro / IoT)</Link></li>
                    <li><Link to="/fans?series=Energy+Efficient+BLDC+Fans" onClick={closeMega}>Energy Efficient BLDC Fans</Link></li>
                    <li><Link to="/fans?series=Vintage+Fans" onClick={closeMega}>Vintage Fans</Link></li>
                    <li><Link to="/fans?series=Decorative+Fans" onClick={closeMega}>Decorative Fans</Link></li>
                    <li><Link to="/fans?series=Classic+Fans" onClick={closeMega}>Classic Fans</Link></li>
                    <li><Link to="/fans?series=TPW+Fans" onClick={closeMega}>TPW, Exhaust &amp; Industrial</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/lights" className="mega-col-title" onClick={closeMega}>
                    Lights
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/lights?type=Bulb" onClick={closeMega}>Bulbs &amp; Candle Bulbs</Link></li>
                    <li><Link to="/lights?type=Spotlight" onClick={closeMega}>Spotlights, COB &amp; Track</Link></li>
                    <li><Link to="/lights?type=Flood+Light" onClick={closeMega}>Flood, High Bay &amp; Low Bay</Link></li>
                    <li><Link to="/lights?type=Solar+Street+Light" onClick={closeMega}>Solar Street, Post &amp; Wall</Link></li>
                    <li><Link to="/lights?app=Indoor" onClick={closeMega}>Indoor &amp; Outdoor Lights</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/collection?category=Home+Wires" className="mega-col-title" onClick={closeMega}>
                    Home Wires &amp; Cables
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/categories/wires/fr-wires" onClick={closeMega}>FR Single-Core Wires</Link></li>
                    <li><Link to="/categories/cables/submersible-cables" onClick={closeMega}>Submersible Flat Cables</Link></li>
                    <li><Link to="/categories/cables/multi-core-wires" onClick={closeMega}>Multicore Flexible Cables</Link></li>
                    <li><Link to="/categories/cables/power-cables" onClick={closeMega}>WPTC Service Cables</Link></li>
                    <li><Link to="/collection?category=Home+Wires" onClick={closeMega}>All Vasura Wires &amp; Cables</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/switch-gears" className="mega-col-title" onClick={closeMega}>
                    Switch Gears
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/switch-gears" onClick={closeMega}>All Switch Gears &amp; DBs</Link></li>
                    <li><Link to="/categories/switchgear-protection/mcb" onClick={closeMega}>MCB &amp; MCCB</Link></li>
                    <li><Link to="/categories/switchgear-protection/rccb" onClick={closeMega}>RCCB &amp; RCBO</Link></li>
                    <li><Link to="/categories/switchgear-protection/distribution-boards" onClick={closeMega}>Distribution Boards (DB)</Link></li>
                    <li><Link to="/categories/switches-fittings/modular-switches" onClick={closeMega}>Modular &amp; Smart Switches</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/brands" className="mega-col-title" onClick={closeMega}>
                    Brands
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/brands/orient" onClick={closeMega}>Orient Electric (Fans)</Link></li>
                    <li><Link to="/brands/luker" onClick={closeMega}>LUKER (Lighting)</Link></li>
                    <li><Link to="/brands/sturlite" onClick={closeMega}>Sturlite (LED &amp; Outdoor)</Link></li>
                    <li><Link to="/brands/schneider" onClick={closeMega}>Schneider Electric</Link></li>
                    <li><Link to="/brands/lauritz-knudsen" onClick={closeMega}>Lauritz Knudsen</Link></li>
                    <li><Link to="/brands/vasura" onClick={closeMega}>Vasura (Wires &amp; Cables)</Link></li>
                  </ul>
                  <Link
                    to="/collection"
                    className="btn-primary"
                    style={{ marginTop: 12, padding: '8px 14px', fontSize: 12.5, width: '100%', justifyContent: 'center' }}
                    onClick={closeMega}
                  >
                    View All Products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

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
              <NavLink to="/collection" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                All Products
              </NavLink>
              <NavLink to="/fans" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Fans
              </NavLink>
              <NavLink to="/lights" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Lights
              </NavLink>
              <NavLink to="/collection?category=Home+Wires" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Home Wires
              </NavLink>
              <NavLink to="/switch-gears" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Switch Gears
              </NavLink>
              <NavLink to="/categories" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                All Categories
              </NavLink>
              {compareIds.length > 0 && (
                <NavLink to="/compare" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                  Compare ({compareIds.length})
                </NavLink>
              )}
              <NavLink to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Company
              </NavLink>
              <NavLink to="/contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </NavLink>
            </div>
          </div>
        )}
      </header>

      {/* Dark Overlay behind Mega Menu */}
      {activeMega && (
        <div
          className="mega-menu-backdrop"
          onMouseEnter={closeMega}
          onClick={closeMega}
          aria-hidden="true"
        />
      )}

      {/* Wishlist Slide-over Drawer */}
      {isWishlistOpen && (
        <div className="enquiry-drawer-backdrop" onClick={closeWishlist} role="presentation">
          <aside
            className="enquiry-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Wishlist"
          >
            <div className="enquiry-drawer-handle" aria-hidden="true" />
            <div className="enquiry-drawer-header">
              <div>
                <h2>Saved Wishlist</h2>
                <p>{wishlistProducts.length} saved items</p>
              </div>
              <button type="button" className="enquiry-drawer-close" onClick={closeWishlist} aria-label="Close wishlist">
                <X size={20} />
              </button>
            </div>

            <div className="enquiry-drawer-body">
              {wishlistProducts.length === 0 ? (
                <div className="enquiry-drawer-empty">
                  <Heart size={36} color="#94A3B8" />
                  <p>No products in your wishlist yet.</p>
                  <button type="button" className="btn-primary" onClick={closeWishlist}>
                    Explore Products
                  </button>
                </div>
              ) : (
                <div className="enquiry-drawer-list">
                  {wishlistProducts.map((prod) => (
                    <div key={prod.id} className="enquiry-drawer-item">
                      <img src={prod.image} alt={prod.name} className="enquiry-drawer-item-img" />
                      <div className="enquiry-drawer-item-info">
                        <Link to={`/product/${prod.id}`} onClick={closeWishlist} className="enquiry-drawer-item-name">
                          {prod.name}
                        </Link>
                        <div className="enquiry-drawer-item-meta">{prod.wattageOptions}</div>
                        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ padding: '6px 12px', fontSize: 12 }}
                            onClick={() => addRfqItem(prod.id, 1)}
                          >
                            Add to Cart
                          </button>
                          <button
                            type="button"
                            className="enquiry-drawer-remove"
                            onClick={() => removeWishlist(prod.id)}
                            aria-label={`Remove ${prod.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      <main style={{ flex: 1 }}>{children}</main>

      <div className="floating-actions-dock">
        {compareIds.length > 0 && (
          <Link to="/compare" className="floating-compare-bar" style={{ position: 'static' }}>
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
                <li><Link to="/collection">All Collection</Link></li>
                <li><Link to="/categories">All Categories</Link></li>
                {compareIds.length > 0 && (
                  <li><Link to="/compare">Product Comparison ({compareIds.length})</Link></li>
                )}
                <li><Link to="/about">Company</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Top Categories</div>
              <ul className="footer-links">
                <li><Link to="/fans">Fans</Link></li>
                <li><Link to="/lights">Lights</Link></li>
                <li><Link to="/collection?category=Home+Wires">Home Wires &amp; Cables</Link></li>
                <li><Link to="/switch-gears">Switch Gears</Link></li>
                <li><Link to="/brands">Brands</Link></li>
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

          {/* SINDHU ELECTRICALS Policies Directory */}
          <div className="footer-policies-block">
            <div className="footer-policies-header">
              <div className="footer-policies-brand">SINDHU ELECTRICALS</div>
              <div className="footer-policies-tagline">Electrical · Home Automation</div>
            </div>

            <div className="footer-policies-columns">
              <div>
                <div className="footer-policies-col-title">Customer Policies</div>
                <ul className="footer-policies-list">
                  {CUSTOMER_POLICIES.map((policy) => (
                    <li key={policy.slug}>
                      <Link to={`/policies/${policy.slug}`} className="footer-policy-link">
                        <span>{policy.title}</span>
                        <ChevronRight size={15} className="footer-policy-chevron" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="footer-policies-col-title">Business &amp; Legal</div>
                <ul className="footer-policies-list">
                  {BUSINESS_LEGAL_POLICIES.map((policy) => (
                    <li key={policy.slug}>
                      <Link to={`/policies/${policy.slug}`} className="footer-policy-link">
                        <span>{policy.title}</span>
                        <ChevronRight size={15} className="footer-policy-chevron" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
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
