import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileDown, Search, CheckCircle2, FileText } from 'lucide-react';
import { DOWNLOADS } from '../data/catalogue';
import { downloadDocument } from '../utils/downloadHelper';

const DOC_TYPES = ['All', 'Product Catalogue', 'Technical Datasheet', 'Manufacturer Brochure'];

export function DownloadCentrePage() {
  const [activeType, setActiveType] = useState('All');
  const [filterText, setFilterText] = useState('');
  const [downloadedId, setDownloadedId] = useState(null);

  const filteredDownloads = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return DOWNLOADS.filter((item) => {
      if (activeType !== 'All' && item.type !== activeType) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [activeType, filterText]);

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
          <span className="current">Download Centre</span>
        </nav>

        <div className="category-hero" style={{ marginBottom: 24 }}>
          <div className="category-hero-text">
            <h1>Download Centre</h1>
            <p>
              Download product catalogues, technical datasheets, and manufacturer brochures for
              residential, commercial, and industrial projects.
            </p>
          </div>
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 6px 18px rgba(13, 59, 122, 0.1)',
            }}
          >
            <FileText size={32} color="#0B356E" />
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: '#0B356E' }}>
                {DOWNLOADS.length} Documents
              </div>
              <div style={{ fontSize: 12.5, color: '#64748B' }}>
                Catalogues • Datasheets • Brochures
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs + Search */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {DOC_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                className={`filter-tab-btn ${activeType === type ? 'active' : ''}`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="header-search" style={{ maxWidth: 280 }}>
            <Search size={15} className="header-search-icon" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter documents..."
              aria-label="Filter downloadable documents"
            />
          </div>
        </div>

        <div className="cards-grid-3">
          {filteredDownloads.map((item) => (
            <div
              key={item.id}
              className="surface-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span className="doc-type-badge">{item.type}</span>
                  <span style={{ fontSize: 12, color: '#64748B', fontWeight: 600 }}>
                    {item.size}
                  </span>
                </div>

                <h2 style={{ fontSize: 17, fontWeight: 800, color: '#0B356E', marginBottom: 6 }}>
                  {item.title}
                </h2>
                <div style={{ fontSize: 12.5, color: '#64748B', marginBottom: 10 }}>
                  {item.brand} • {item.category}
                </div>
                <p style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.5, margin: '0 0 12px' }}>
                  {item.summary}
                </p>

                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: '#475569', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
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
      </div>
    </div>
  );
}
