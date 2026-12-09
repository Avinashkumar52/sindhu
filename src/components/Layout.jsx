import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Mail,
  Search,
  ChevronDown,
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
import { useCompare } from '../context/CompareContext';
import { useRfq } from '../context/RfqContext';
import { useWishlist } from '../context/WishlistContext';

const MEGA_MENUS = {
  fans: {
    title: 'Fans',
    to: '/collection?category=Fans',
    columns: [
      {
        heading: 'Ceiling & Smart Fans',
        items: [
          { label: 'Ceiling Fans', to: '/categories/fans/ceiling-fans' },
          { label: 'BLDC Fans', to: '/categories/fans/bldc-fans' },
          { label: 'Designer Fans', to: '/categories/fans/designer-fans' },
          { label: 'Smart Fans', to: '/categories/fans/smart-fans' },
          { label: 'Remote Control Fans', to: '/categories/fans/remote-control-fans' },
        ],
      },
      {
        heading: 'Portable & Ventilation',
        items: [
          { label: 'Table Fans', to: '/categories/fans/table-fans' },
          { label: 'Pedestal Fans', to: '/categories/fans/pedestal-fans' },
          { label: 'Wall Fans', to: '/categories/fans/wall-fans' },
          { label: 'Exhaust Fans', to: '/categories/fans/exhaust-fans' },
          { label: 'Industrial Fans', to: '/categories/fans/industrial-fans' },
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

  const closeMega = () => setActiveMega(null);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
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
                onMouseEnter={() => setActiveMega('all-categories')}
                onClick={() => {
                  closeMega();
                  navigate('/collection');
                }}
              >
                <span>All Categories</span>
                <ChevronDown size={14} />
              </button>

              <button
                type="button"
                className={`nav-link ${activeMega === 'fans-mega' ? 'active' : ''}`}
                onMouseEnter={() => setActiveMega('fans-mega')}
                onClick={() => {
                  closeMega();
                  navigate('/fans');
                }}
              >
                <span>Fans</span>
                <ChevronDown size={14} />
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

        {/* Fans 8-Section Mega Menu */}
        {activeMega === 'fans-mega' && (
          <div className="mega-menu-panel">
            <div className="container">
              <div className="mega-fans-grid">
                <div className="mega-col">
                  <Link to="/fans?segment=New+Launch" className="mega-col-title" onClick={closeMega}>
                    New Launch
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?segment=New+Launch" onClick={closeMega}>New Launch Fans</Link></li>
                    <li><Link to="/fans?feature=5+Blades" onClick={closeMega}>5-Blade Silent BLDC</Link></li>
                  </ul>

                  <div className="mega-col-title" style={{ marginTop: 14 }}>By Technology</div>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?motor=BLDC" onClick={closeMega}>BLDC Fans</Link></li>
                    <li><Link to="/fans?motor=Regular" onClick={closeMega}>Standard / Regular</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <div className="mega-col-title">By Type</div>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?type=Ceiling+Fans" onClick={closeMega}>Ceiling Fans</Link></li>
                    <li><Link to="/fans?type=Table+Fans" onClick={closeMega}>Table Fans</Link></li>
                    <li><Link to="/fans?type=Wall+Fans" onClick={closeMega}>Wall Fans</Link></li>
                    <li><Link to="/fans?type=Pedestal+Fans" onClick={closeMega}>Pedestal Fans</Link></li>
                    <li><Link to="/fans?type=Exhaust+Fans" onClick={closeMega}>Exhaust Fans</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <div className="mega-col-title">By Use</div>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?use=Multipurpose" onClick={closeMega}>Multipurpose</Link></li>
                    <li><Link to="/fans?use=Personal" onClick={closeMega}>Personal</Link></li>
                    <li><Link to="/fans?use=Cabin" onClick={closeMega}>Cabin</Link></li>
                  </ul>

                  <div className="mega-col-title" style={{ marginTop: 14 }}>By Finish</div>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?finishGroup=Wooden" onClick={closeMega}>Wooden Finish</Link></li>
                    <li><Link to="/fans?finishGroup=Metallic" onClick={closeMega}>Metallic Finish</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <div className="mega-col-title">By Segment</div>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?segment=Super+Premium" onClick={closeMega}>Super Premium</Link></li>
                    <li><Link to="/fans?segment=Designer" onClick={closeMega}>Designer</Link></li>
                    <li><Link to="/fans?segment=Sleek" onClick={closeMega}>Sleek</Link></li>
                    <li><Link to="/fans?segment=Decorative" onClick={closeMega}>Decorative</Link></li>
                    <li><Link to="/fans?segment=Economy" onClick={closeMega}>Economy</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <div className="mega-col-title">By Design &amp; Features</div>
                  <ul className="mega-col-list">
                    <li><Link to="/fans?feature=Remote" onClick={closeMega}>Remote Control</Link></li>
                    <li><Link to="/fans?feature=Regulator" onClick={closeMega}>Regulator Operated</Link></li>
                    <li><Link to="/fans?feature=ABS+Blades" onClick={closeMega}>ABS Blades</Link></li>
                    <li><Link to="/fans?feature=5+Blades" onClick={closeMega}>5 Blades</Link></li>
                  </ul>
                  <Link
                    to="/fans"
                    className="btn-primary"
                    style={{ marginTop: 12, padding: '8px 14px', fontSize: 12.5, width: '100%', justifyContent: 'center' }}
                    onClick={closeMega}
                  >
                    Explore All Fans
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Mega Menu Dropdown for All Categories */}
        {activeMega === 'all-categories' && (
          <div className="mega-menu-panel">
            <div className="container">
              <div className="mega-wires-grid">
                <div className="mega-col">
                  <Link to="/collection?category=Fans" className="mega-col-title" onClick={closeMega}>
                    Fans
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/categories/fans/ceiling-fans" onClick={closeMega}>Ceiling Fans</Link></li>
                    <li><Link to="/categories/fans/bldc-fans" onClick={closeMega}>BLDC Fans</Link></li>
                    <li><Link to="/categories/fans/designer-fans" onClick={closeMega}>Designer Fans</Link></li>
                    <li><Link to="/categories/fans/table-fans" onClick={closeMega}>Table &amp; Pedestal Fans</Link></li>
                    <li><Link to="/categories/fans/exhaust-fans" onClick={closeMega}>Exhaust &amp; Industrial Fans</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/collection?category=Lights" className="mega-col-title" onClick={closeMega}>
                    Lights
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/categories/led-lighting/led-bulbs" onClick={closeMega}>LED Bulbs &amp; Battens</Link></li>
                    <li><Link to="/categories/led-lighting/led-panel-lights" onClick={closeMega}>Panel &amp; Downlights</Link></li>
                    <li><Link to="/categories/led-lighting/cob-lights" onClick={closeMega}>COB &amp; Track Lights</Link></li>
                    <li><Link to="/categories/decorative-lighting/chandeliers" onClick={closeMega}>Decorative &amp; Chandeliers</Link></li>
                    <li><Link to="/categories/outdoor-industrial-lighting/floodlights" onClick={closeMega}>Outdoor &amp; Street Lights</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/collection?category=Home+Wires" className="mega-col-title" onClick={closeMega}>
                    Home Wires
                  </Link>
                  <ul className="mega-col-list">
                    {MEGA_MENUS['home-wires'].wireTypes.map((wt) => (
                      <li key={wt}>
                        <Link to={`/collection?category=Home+Wires&type=${encodeURIComponent(wt)}`} onClick={closeMega}>
                          {wt} (45 / 90 / 180 MTR)
                        </Link>
                      </li>
                    ))}
                    <li><Link to="/collection?category=Home+Wires" onClick={closeMega}>All Sizes (1.00–6.00 SQMM)</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/collection?category=Switch+Gears" className="mega-col-title" onClick={closeMega}>
                    Switch Gears
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/categories/switchgear-protection/mcb" onClick={closeMega}>MCB &amp; MCCB</Link></li>
                    <li><Link to="/categories/switchgear-protection/rccb" onClick={closeMega}>RCCB &amp; RCBO</Link></li>
                    <li><Link to="/categories/switchgear-protection/distribution-boards" onClick={closeMega}>Distribution Boards</Link></li>
                    <li><Link to="/categories/switches-fittings/modular-switches" onClick={closeMega}>Modular &amp; Smart Switches</Link></li>
                    <li><Link to="/categories/switches-fittings/sockets" onClick={closeMega}>Sockets &amp; Regulators</Link></li>
                  </ul>
                </div>

                <div className="mega-col">
                  <Link to="/collection?category=Water+Heater" className="mega-col-title" onClick={closeMega}>
                    Water Heater &amp; Appliances
                  </Link>
                  <ul className="mega-col-list">
                    <li><Link to="/categories/home-appliances/instant-water-heaters" onClick={closeMega}>Instant Water Heaters</Link></li>
                    <li><Link to="/categories/home-appliances/storage-water-heaters" onClick={closeMega}>Storage Water Heaters</Link></li>
                    <li><Link to="/categories/home-appliances/air-coolers" onClick={closeMega}>Air Coolers &amp; ACs</Link></li>
                    <li><Link to="/categories/home-appliances/voltage-stabilizers" onClick={closeMega}>Voltage Stabilizers</Link></li>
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
              <NavLink to="/collection?category=Fans" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Fans
              </NavLink>
              <NavLink to="/collection?category=Lights" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Lights
              </NavLink>
              <NavLink to="/collection?category=Home+Wires" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Home Wires
              </NavLink>
              <NavLink to="/collection?category=Switch+Gears" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Switch Gears
              </NavLink>
              <NavLink to="/collection?category=Water+Heater" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Water Heater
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
                <li><Link to="/collection?category=Fans">Fans</Link></li>
                <li><Link to="/collection?category=Lights">Lights</Link></li>
                <li><Link to="/collection?category=Home+Wires">Home Wires</Link></li>
                <li><Link to="/collection?category=Switch+Gears">Switch Gears</Link></li>
                <li><Link to="/collection?category=Water+Heater">Water Heater</Link></li>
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
