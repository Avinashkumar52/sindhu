import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Handshake,
  Box,
  Headset,
  ChevronRight,
  ShieldCheck,
  Tag,
  Zap,
  Building2,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS } from '../data/catalogue';

const WHY_SHOP_ITEMS = [
  {
    icon: Zap,
    title: 'Complete Electrical Solutions',
    desc: 'From wires, cables and switchgear to lighting, fans, appliances and smart home automation, find all your electrical requirements under one roof.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Brands & Quality Products',
    desc: 'Choose from a wide range of electrical products from trusted manufacturers, with a focus on quality, reliability and long-term performance.',
  },
  {
    icon: Tag,
    title: 'Competitive & Transparent Pricing',
    desc: 'Fair and competitive pricing for individual customers, electricians, contractors, retailers and bulk purchasers.',
  },
  {
    icon: Lightbulb,
    title: 'Energy-Efficient Solutions',
    desc: 'Explore energy-saving LED lighting, BLDC fans and smart electrical products designed to reduce energy consumption and operating costs.',
  },
  {
    icon: Headset,
    title: 'Expert Technical Guidance',
    desc: 'Benefit from professional electrical engineering knowledge and personalised guidance to select products that suit your technical requirements and budget.',
  },
  {
    icon: Building2,
    title: 'Retail & Wholesale Supply',
    desc: 'From individual household requirements to large-scale commercial and industrial projects, we support retail purchases, wholesale distribution and bulk orders.',
  },
  {
    icon: Wrench,
    title: 'Dedicated After-Sales Support',
    desc: 'Get assistance with product-related enquiries, installation support, troubleshooting and manufacturer warranty coordination.',
  },
  {
    icon: Handshake,
    title: 'Customer-First Approach',
    desc: 'We believe in building lasting relationships through honest recommendations, dependable service and transparent communication.',
  },
];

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
    PRODUCTS.find((p) => p.brandId === 'schneider'),
    PRODUCTS.find((p) => p.brandId === 'lauritz-knudsen'),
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
        <div className="home-lower-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 32 }}>
          <div className="surface-panel">
            <div className="panel-header">
              <h3>Featured Products</h3>
              <Link to="/collection" className="panel-link">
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

        {/* Why Shop With Sindhu Electricals? */}
        <div className="section-divider-heading">
          <span className="line" />
          <h2>Why Shop With Sindhu Electricals?</h2>
          <span className="line" />
        </div>

        <div className="surface-panel why-shop-panel" style={{ marginBottom: 40 }}>
          <div className="why-shop-grid">
            {WHY_SHOP_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="why-shop-item">
                  <div className="why-shop-icon-box">
                    <Icon size={21} strokeWidth={2} />
                  </div>
                  <div className="why-shop-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
