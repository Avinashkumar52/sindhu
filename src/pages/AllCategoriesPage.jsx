import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalogue';

export function AllCategoriesPage() {
  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">All categories</span>
        </nav>

        <h1 className="page-title">All categories</h1>
        <p className="page-subtitle">Browse the complete electrical and power solutions catalogue</p>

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
