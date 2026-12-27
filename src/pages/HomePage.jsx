import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Handshake,
  Box,
  Headset,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Tag,
  Zap,
  Building2,
  Lightbulb,
  Wrench,
  MapPin,
  Truck,
  ExternalLink,
} from 'lucide-react';
import { BRANDS, CATEGORIES, CONTACT_INFO, PRODUCTS } from '../data/catalogue';
import { ResilientImage } from '../components/ResilientImage';

const WHY_SHOP_ITEMS = [
  {
    icon: Zap,
    title: 'Complete Electrical Solutions',
    desc: 'Your one-stop electrical shop in Khammam for electrical wires, cables, modular switches, MCBs, RCCBs, distribution boards, LED lighting, fans, appliances and smart home automation products.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Brands & Quality Electrical Products',
    desc: 'Discover quality electrical materials and accessories from trusted manufacturers for residential, commercial and industrial applications.',
  },
  {
    icon: Tag,
    title: 'Competitive & Transparent Pricing',
    desc: 'Get competitive prices on electrical supplies, wiring materials, lighting and switchgear for homeowners, electricians, contractors, retailers and bulk buyers.',
  },
  {
    icon: Lightbulb,
    title: 'Energy-Efficient Electrical Solutions',
    desc: 'Explore energy-saving LED lights, BLDC ceiling fans, smart switches and home automation solutions designed to reduce electricity consumption.',
  },
  {
    icon: Headset,
    title: 'Expert Electrical & Technical Guidance',
    desc: 'Receive professional electrical engineering guidance for house wiring, electrical protection, cable selection, lighting requirements and smart home solutions.',
  },
  {
    icon: Building2,
    title: 'Retail & Wholesale Electrical Supply',
    desc: 'We cater to homeowners, electricians, builders, electrical contractors, retailers and industrial customers with retail electrical sales, wholesale distribution and bulk material supply.',
  },
  {
    icon: Wrench,
    title: 'Dedicated After-Sales Support',
    desc: 'Get reliable electrical product support, installation assistance, troubleshooting and manufacturer warranty coordination in Khammam.',
  },
  {
    icon: Handshake,
    title: 'Customer-First Approach',
    desc: 'Your dependable electrical supply partner in Khammam, committed to honest technical recommendations, transparent pricing and long-term customer relationships.',
  },
];

const HERO_SLIDES = [
  {
    eyebrow: 'Complete Range of',
    title: 'Electrical Products &\nPower Solutions',
    segments: ['Residential', 'Commercial', 'Industrial'],
    ctaText: 'Explore Products',
    ctaLink: '/collection',
    image: '/images/hero-products.webp',
    alt: 'SINDHU Complete Range of Electrical Products and Power Solutions',
  },
  {
    eyebrow: 'Energy-Efficient',
    title: 'LED Lighting &\nBLDC Ceiling Fans',
    segments: ['Homes', 'Offices', 'Showrooms'],
    ctaText: 'Browse LED Lighting',
    ctaLink: '/categories/led-lighting',
    image: '/images/hero-lighting.webp',
    alt: 'SINDHU Energy-Efficient LED Lighting and BLDC Ceiling Fans',
  },
  {
    eyebrow: 'Safety & Reliability',
    title: 'Wires, Cables &\nSwitchgear Protection',
    segments: ['FR / FRLS Wires', 'Armoured Cables', 'MCBs & DBs'],
    ctaText: 'View Switchgear',
    ctaLink: '/categories/switchgear-protection',
    image: '/images/hero-switchgear.webp',
    alt: 'SINDHU Wires, Cables and Switchgear Protection',
  },
];

const LOOP_SLIDES = [HERO_SLIDES[HERO_SLIDES.length - 1], ...HERO_SLIDES, HERO_SLIDES[0]];

export function HomePage() {
  const [trackIdx, setTrackIdx] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const activeRealIdx = (trackIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((slide) => {
        const img = new window.Image();
        img.src = slide.image;
      });
    }, 450);
    return () => window.clearTimeout(preloadTimer);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setIsTransitioning(true);
      setTrackIdx((prev) => (prev >= LOOP_SLIDES.length - 1 ? 1 : prev + 1));
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPaused, trackIdx]);

  const snapLoopBoundary = () => {
    if (trackIdx === 0 || trackIdx === LOOP_SLIDES.length - 1) {
      const targetIdx = trackIdx === 0 ? HERO_SLIDES.length : 1;
      setIsTransitioning(false);
      setTrackIdx(targetIdx);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  };

  useEffect(() => {
    if (trackIdx !== 0 && trackIdx !== LOOP_SLIDES.length - 1) return undefined;
    const fallbackTimer = window.setTimeout(snapLoopBoundary, 380);
    return () => window.clearTimeout(fallbackTimer);
  }, [trackIdx]);

  const goToPrev = () => {
    if (trackIdx <= 0) return;
    setIsTransitioning(true);
    setTrackIdx((prev) => Math.max(prev - 1, 0));
  };

  const goToNext = () => {
    if (trackIdx >= LOOP_SLIDES.length - 1) return;
    setIsTransitioning(true);
    setTrackIdx((prev) => Math.min(prev + 1, LOOP_SLIDES.length - 1));
  };

  const goToRealSlide = (idx) => {
    setIsTransitioning(true);
    setTrackIdx(idx + 1);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (diff > 40) goToNext();
    else if (diff < -40) goToPrev();
    touchStartX.current = null;
  };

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
          <div
            className="hero-card"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured electrical solutions"
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`hero-slides-track ${!isTransitioning ? 'no-transition' : ''}`}
              style={{ transform: `translateX(-${trackIdx * 100}%)` }}
              onTransitionEnd={(e) => {
                if (e.target === e.currentTarget) {
                  snapLoopBoundary();
                }
              }}
            >
              {LOOP_SLIDES.map((slide, tIdx) => {
                const HeadingTag = tIdx === 1 ? 'h1' : 'h2';
                const isVisible = tIdx === trackIdx;
                return (
                  <div
                    key={`${tIdx}-${slide.ctaLink}`}
                    className="hero-slide"
                    aria-hidden={!isVisible}
                  >
                    <ResilientImage
                      src={slide.image}
                      alt={slide.alt}
                      className="hero-bg-img"
                      loading={tIdx === 1 ? 'eager' : 'lazy'}
                      fetchPriority={tIdx === 1 ? 'high' : undefined}
                      fallbackSrc="/images/hero-products.webp"
                    />
                    <div className="hero-overlay" />

                    <div className="hero-content">
                      <div className="hero-eyebrow">{slide.eyebrow}</div>
                      <HeadingTag className="hero-title" style={{ whiteSpace: 'pre-line' }}>
                        {slide.title}
                      </HeadingTag>

                      <div className="hero-segments">
                        {slide.segments.map((seg, i) => (
                          <React.Fragment key={seg}>
                            {i > 0 && <span className="sep">|</span>}
                            <span className={i === 0 ? 'seg-first' : ''}>{seg}</span>
                          </React.Fragment>
                        ))}
                      </div>

                      <Link
                        to={slide.ctaLink}
                        className="btn-primary"
                        tabIndex={isVisible ? 0 : -1}
                      >
                        <span>{slide.ctaText}</span>
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="hero-arrow hero-arrow-prev"
              onClick={goToPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="hero-arrow hero-arrow-next"
              onClick={goToNext}
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* 3 Carousel Dots */}
          <div className="hero-dots" aria-label="Hero slide selector">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.ctaLink}
                type="button"
                className={`hero-dot ${activeRealIdx === idx ? 'active' : ''}`}
                onClick={() => goToRealSlide(idx)}
                aria-label={`Slide ${idx + 1}: ${slide.eyebrow} ${slide.title.replace(/\n/g, ' ')}`}
                aria-pressed={activeRealIdx === idx}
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
                <ResilientImage
                  src={cat.image}
                  alt={cat.name}
                  loading="eager"
                  fallbackSrc="/images/cat-led.webp"
                />
              </div>
              <div className="home-cat-title">{cat.name}</div>
            </Link>
          ))}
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
                {BRANDS.filter((brand) => Boolean(brand.logo)).map((brand) => (
                  <Link
                    key={`${dupIdx}-${brand.id}`}
                    to={`/brands/${brand.id}`}
                    className="brand-marquee-logo-card"
                    title={brand.name}
                    aria-label={brand.name}
                    tabIndex={dupIdx === 1 ? -1 : undefined}
                  >
                    {brand.logo ? (
                      <ResilientImage
                        src={brand.logo}
                        alt={brand.name}
                        className="brand-marquee-logo-img"
                        loading={dupIdx === 0 ? 'eager' : 'lazy'}
                      />
                    ) : (
                      <span className="brand-marquee-wordmark">{brand.name.toUpperCase()}</span>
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
                  <ResilientImage src={prod.image} alt={prod.name} loading="lazy" fallbackSrc="/images/cat-led.webp" />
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

        <div className="surface-panel why-shop-panel">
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

        {/* Store Location & 100 km Free Delivery Spotlight */}
        <div className="surface-panel home-location-spotlight" style={{ marginBottom: 24 }}>
          <div className="home-location-left">
            <div className="store-location-eyebrow">Showroom Location &amp; Delivery Policy</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0B356E', margin: '4px 0 8px' }}>
              {CONTACT_INFO.fullCompanyName}
            </h3>
            <p className="home-location-addr">
              <MapPin size={16} color="#DC2626" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{CONTACT_INFO.address}</span>
            </p>
            <div className="home-delivery-pills">
              <span className="delivery-zone-pill is-free">
                <Truck size={14} />
                <span>Free Delivery: Within 100 km</span>
              </span>
              <span className="delivery-zone-pill is-paid">
                <span>Beyond 100 km: Standard Transport Charges Apply</span>
              </span>
            </div>
          </div>

          <div className="home-location-actions">
            <a
              href={CONTACT_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MapPin size={16} />
              <span>Open Location Map</span>
              <ExternalLink size={14} />
            </a>
            <Link to="/contact#store-location" className="btn-outline">
              <span>View Store &amp; Map</span>
            </Link>
          </div>
        </div>

        {/* Benefits & Get in Touch Bar */}
        <div className="benefits-strip" style={{ marginBottom: 36 }}>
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
    </div>
  );
}
