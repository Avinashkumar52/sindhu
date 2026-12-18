import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, FileDown, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, DOWNLOADS, findCategoryById } from '../data/catalogue';
import { downloadDocument } from '../utils/downloadHelper';

export function CategoryDetailPage() {
  const { categoryId } = useParams();
  const category = findCategoryById(categoryId) || CATEGORIES[1];
  const categoryDownloads = DOWNLOADS.filter(
    (d) =>
      d.categoryId === category.id ||
      (category.id === 'wires-cables' && (d.categoryId === 'wires' || d.categoryId === 'cables'))
  );
  const [downloadedId, setDownloadedId] = useState(null);

  const handleDownload = (item) => {
    downloadDocument(item);
    setDownloadedId(item.id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/categories">Categories</Link>
          <ChevronRight size={14} />
          <span className="current">{category.name}</span>
        </nav>

        <div className="category-hero">
          <div className="category-hero-text">
            <h1>{category.name}</h1>
            <p>{category.description}</p>
            {category.specsCollect && (
              <div
                style={{
                  marginTop: 12,
                  display: 'inline-block',
                  background: 'rgba(255,255,255,0.85)',
                  color: '#0B356E',
                  fontSize: 12.5,
                  fontWeight: 600,
                  padding: '6px 12px',
                  borderRadius: 8,
                  border: '1px solid #CFE2F7',
                }}
              >
                <strong>Key Specs:</strong> {category.specsCollect}
              </div>
            )}
          </div>
          <img src={category.image} alt={category.name} className="category-hero-img" />
        </div>

        <h2 style={{ fontSize: 21, fontWeight: 800, color: '#0B356E', marginBottom: 16 }}>
          Browse Product Types ({category.subcategories.length})
        </h2>

        <div className="cards-grid-4">
          {category.subcategories.map((sub, idx) => (
            <Link
              key={sub.id}
              to={`/categories/${category.id}/${sub.id}`}
              className="catalogue-card"
              style={{ alignItems: 'flex-start', textAlign: 'left' }}
            >
              <img src={sub.image} alt={sub.name} className="catalogue-card-img" />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 800,
                    color: '#0B356E',
                    background: '#E7F1FC',
                    padding: '2px 7px',
                    borderRadius: 6,
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="catalogue-card-title">{sub.name}</span>
              </div>
              {sub.desc && <div className="catalogue-card-meta">{sub.desc}</div>}
            </Link>
          ))}
        </div>

        {/* Category-specific Downloads */}
        {categoryDownloads.length > 0 && (
          <section style={{ marginTop: 36 }}>
            <h2 style={{ fontSize: 21, fontWeight: 800, color: '#0B356E', marginBottom: 14 }}>
              {category.name} — Catalogues &amp; Datasheets
            </h2>
            <div className="cards-grid-3">
              {categoryDownloads.map((item) => (
                <div
                  key={item.id}
                  className="surface-panel"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span className="doc-type-badge">{item.type}</span>
                      <span style={{ fontSize: 12, color: '#64748B', fontWeight: 600 }}>{item.size}</span>
                    </div>
                    <h3 style={{ fontSize: 16.5, fontWeight: 800, color: '#0B356E', margin: '0 0 6px' }}>
                      {item.title}
                    </h3>
                    <div style={{ fontSize: 12.5, color: '#64748B', marginBottom: 8 }}>
                      {item.brand}
                    </div>
                    <p style={{ fontSize: 13.5, color: '#334155', margin: 0, lineHeight: 1.5 }}>
                      {item.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => handleDownload(item)}
                  >
                    {downloadedId === item.id ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Downloaded</span>
                      </>
                    ) : (
                      <>
                        <FileDown size={16} />
                        <span>Download {item.format}</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
