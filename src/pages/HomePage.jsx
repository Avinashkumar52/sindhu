import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Handshake,
  Box,
  Headset,
  ChevronRight,
} from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS } from '../data/catalogue';

const BRAND_SCOPE_LABEL = {
  orient: 'Fans',
  luker: 'LED & Deco',
  sturlite: 'LED & Outdoor',
  schneider: 'Switchgear',
  'lauritz-knudsen': 'Switchgear',
  vasura: 'Wires & Cables',
};

const HERO_SLIDES = [
  {
    eyebrow: 'Complete Range of',
    title: 'Electrical Products &\nPower Solutions',
    segments: ['Residential', 'Commercial', 'Industrial'],
    ctaText: 'Explore Products',
    ctaLink: '/collection',
  },
  {
    eyebrow: 'Energy-Efficient',
    title: 'LED Lighting &\nBLDC Ceiling Fans',
    segments: ['Homes', 'Offices', 'Showrooms'],
    ctaText: 'Browse LED Lighting',
    ctaLink: '/categories/led-lighting',
  },
  {
    eyebrow: 'Safety & Reliability',
    title: 'Wires, Cables &\nSwitchgear Protection',
    segments: ['FR / FRLS Wires', 'Armoured Cables', 'MCBs & DBs'],
    ctaText: 'View Switchgear',
    ctaLink: '/categories/switchgear-protection',
  },
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = HERO_SLIDES[slideIdx];

  const featuredProducts = [
    PRODUCTS.find((p) => p.collectionCategory === 'Fans'),
    PRODUCTS.find((p) => p.brandId === 'luker'),
    PRODUCTS.find((p) => p.brandId === 'sturlite'),
    PRODUCTS.find((p) => p.collectionCategory === 'Switch Gears'),
    PRODUCTS.find((p) => p.brandId === 'vasura'),
  ].filter(Boolean);

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-card">
            <img
              src="/images/hero-products.jpg"
              alt="SINDHU Complete Range of Electrical Products and Power Solutions"
              className="hero-bg-img"
            />
            <div className="hero-overlay" />

            <div className="hero-content">
              <div className="hero-eyebrow">{currentSlide.eyebrow}</div>
              <h1 className="hero-title" style={{ whiteSpace: 'pre-line' }}>
                {currentSlide.title}
              </h1>

              <div className="hero-segments">
                {currentSlide.segments.map((seg, i) => (
                  <React.Fragment key={seg}>
                    {i > 0 && <span className="sep">|</span>}
                    <span className={i === 0 ? 'seg-first' : ''}>{seg}</span>
                  </React.Fragment>
                ))}
              </div>

              <Link to={currentSlide.ctaLink} className="btn-primary">
                <span>{currentSlide.ctaText}</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* 3 Carousel Dots */}
          <div className="hero-dots" aria-label="Hero slide selector">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`hero-dot ${slideIdx === idx ? 'active' : ''}`}
                onClick={() => setSlideIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Explore Categories */}
      <section className="container">
        <div className="section-divider-heading">
          <span className="line" />
          <h2>Explore Categories</h2>
          <span className="line" />
        </div>

        <div className="home-categories-grid">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.id}`} className="home-cat-card">
              <div className="home-cat-thumb">
                <img src={cat.image} alt={cat.name} />
              </div>
              <div className="home-cat-title">{cat.name}</div>
            </Link>
          ))}
        </div>

        {/* Benefits & Get in Touch Bar */}
        <div className="benefits-strip">
          <div className="benefits-items">
            <div className="benefit-item">
              <Award size={22} className="benefit-icon" />
              <span>Wide Product Range</span>
            </div>
            <div className="benefit-item">
              <Handshake size={22} className="benefit-icon" />
              <span>Authorised Dealership Brands</span>
            </div>
            <div className="benefit-item">
              <Box size={22} className="benefit-icon" />
              <span>Reliable Solutions</span>
            </div>
            <div className="benefit-item">
              <Headset size={22} className="benefit-icon" />
              <span>Product Enquiry Support</span>
            </div>
          </div>

          <Link to="/contact" className="btn-primary" style={{ position: 'relative', zIndex: 2 }}>
            <span>Get in Touch</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Authorised Brands Infinite Marquee Strip */}
      <section className="brand-marquee-section" aria-label="Authorised Brands">
        <div className="container">
          <div className="brand-marquee-eyebrow">Authorised Brands</div>
        </div>
        <div className="brand-marquee-viewport">
          <div className="brand-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="brand-marquee-group" aria-hidden={dupIdx === 1}>
                {BRANDS.map((brand) => (
                  <Link
                    key={`${dupIdx}-${brand.id}`}
                    to={`/brands/${brand.id}`}
                    className="brand-marquee-item"
                    tabIndex={dupIdx === 1 ? -1 : undefined}
                  >
                    <span className="brand-marquee-wordmark">{brand.name.toUpperCase()}</span>
                    {BRAND_SCOPE_LABEL[brand.id] && (
                      <span className="brand-marquee-sub">{BRAND_SCOPE_LABEL[brand.id]}</span>
                    )}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        {/* Featured Products */}
        <div className="home-lower-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 40 }}>
          <div className="surface-panel">
            <div className="panel-header">
              <h3>Featured Products</h3>
              <Link to="/categories/led-lighting/led-panel-lights" className="panel-link">
                <span>View all</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="featured-mini-grid">
              {featuredProducts.map((prod) => (
                <Link key={prod.id} to={`/product/${prod.id}`} className="mini-product-card">
                  <img src={prod.image} alt={prod.name} />
                  <div className="title">{prod.name}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
