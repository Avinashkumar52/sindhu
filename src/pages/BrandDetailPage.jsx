import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { BRANDS, CATEGORIES } from '../data/catalogue';

export function BrandDetailPage() {
  const { brandId } = useParams();
  const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];
  const brandCategories = CATEGORIES.filter((c) => brand.categories.includes(c.id));

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/brands">Brands</Link>
          <ChevronRight size={14} />
          <span className="current">{brand.name}</span>
        </nav>

        <div className="category-hero" style={{ marginBottom: 24 }}>
          <div className="category-hero-text">
            <h1>{brand.name}</h1>
            <p>{brand.description}</p>
          </div>
          <div
            style={{
              background: '#FFFFFF',
              padding: '20px 32px',
              borderRadius: 12,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 26,
              color: brand.accent,
              boxShadow: '0 4px 14px rgba(13,59,122,0.08)',
            }}
          >
            {brand.name.toUpperCase()}
          </div>
        </div>

        <h2 style={{ fontSize: 21, fontWeight: 800, color: '#0B356E', marginBottom: 16 }}>
          Brand Collection
        </h2>

        <div className="cards-grid-3">
          {brandCategories.map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.id}`} className="catalogue-card">
              <img src={cat.image} alt={cat.name} className="catalogue-card-img" />
              <div className="catalogue-card-title">{cat.name}</div>
              <div className="catalogue-card-meta">Explore {brand.name} range</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
