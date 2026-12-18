import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { BRANDS } from '../data/catalogue';

export function BrandsPage() {
  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Brands</span>
        </nav>

        <h1 className="page-title">Brands</h1>
        <p className="page-subtitle">Browse electrical products and solutions by manufacturer</p>

        <div className="cards-grid-3">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={`/brands/${brand.id}`}
              className="catalogue-card"
              style={{ alignItems: 'flex-start', textAlign: 'left', padding: 24, minHeight: 160, justifyContent: 'space-between' }}
            >
              {brand.logo ? (
                <div style={{ height: 54, display: 'flex', alignItems: 'center', marginBottom: 12 }}>
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    style={{ maxHeight: 50, maxWidth: 180, width: 'auto', height: 'auto', objectFit: 'contain' }}
                  />
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: 22,
                    color: brand.accent,
                    letterSpacing: '0.04em',
                  }}
                >
                  {brand.name.toUpperCase()}
                </div>
              )}
              <div>
                <div className="catalogue-card-title">{brand.name}</div>
                <div className="catalogue-card-meta">{brand.tagline}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
