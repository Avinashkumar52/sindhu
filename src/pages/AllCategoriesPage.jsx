import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalogue';

export function AllCategoriesPage() {
  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">All categories</span>
        </nav>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
          <div>
            <h1 className="page-title">All categories</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>
              Browse all {CATEGORIES.length} categories or view all {PRODUCTS.length} products in one place
            </p>
          </div>
          <Link to="/collection" className="btn-primary">
            <span>View All {PRODUCTS.length} Products</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="cards-grid-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.id}`} className="catalogue-card">
              <img src={cat.image} alt={cat.name} className="catalogue-card-img" />
              <div className="catalogue-card-title">{cat.name}</div>
              <div className="catalogue-card-meta">{cat.subcategories.length} Subcategories</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
