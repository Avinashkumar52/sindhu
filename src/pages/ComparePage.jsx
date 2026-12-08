import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus, X, Scale, Mail, Trash2 } from 'lucide-react';
import { PRODUCTS, BRANDS, CATEGORIES } from '../data/catalogue';
import { useCompare } from '../context/CompareContext';

export function ComparePage() {
  const { compareProducts, addCompare, removeCompare, clearCompare } = useCompare();
  const [selectedToAdd, setSelectedToAdd] = useState('');

  const availableToAdd = PRODUCTS.filter(
    (p) => !compareProducts.some((cp) => cp.id === p.id)
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (selectedToAdd) {
      addCompare(selectedToAdd);
      setSelectedToAdd('');
    }
  };

  const getBrandName = (brandId) => BRANDS.find((b) => b.id === brandId)?.name || '—';
  const getCatName = (catId) => CATEGORIES.find((c) => c.id === catId)?.name || '—';

  const specRows = [
    { label: 'Category', render: (p) => getCatName(p.categoryId) },
    { label: 'Brand', render: (p) => getBrandName(p.brandId) },
    { label: 'Power Consumption', render: (p) => p.powerConsumption, highlight: true },
    { label: 'Dimensions', render: (p) => p.dimensions, highlight: true },
    { label: 'Warranty', render: (p) => p.warranty, highlight: true },
    { label: 'Product Type', render: (p) => p.productType },
    { label: 'Wattage / Rating Options', render: (p) => p.wattageOptions },
    { label: 'Mounting Type', render: (p) => p.mountingType },
    { label: 'Beam / Technical Spec', render: (p) => p.beamAngle },
    { label: 'Application', render: (p) => p.application },
  ];

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="current">Product Comparison</span>
        </nav>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 22 }}>
          <div>
            <h1 className="page-title">Product Comparison</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>
              Compare 2 to 4 electrical products side-by-side on power consumption, dimensions, warranty, and specifications
            </p>
          </div>

          <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              value={selectedToAdd}
              onChange={(e) => setSelectedToAdd(e.target.value)}
              aria-label="Select product to compare"
              disabled={compareProducts.length >= 4}
              style={{
                padding: '9px 12px',
                borderRadius: 8,
                border: '1px solid #CBD5E1',
                background: '#FFFFFF',
                fontSize: 13.5,
                minWidth: 220,
              }}
            >
              <option value="">
                {compareProducts.length >= 4 ? 'Max 4 products selected' : '+ Add product to compare...'}
              </option>
              {availableToAdd.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.wattage})
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="btn-primary"
              disabled={!selectedToAdd || compareProducts.length >= 4}
              style={{ padding: '9px 16px', fontSize: 13.5, opacity: !selectedToAdd || compareProducts.length >= 4 ? 0.55 : 1 }}
            >
              <Plus size={15} />
              <span>Add</span>
            </button>

            {compareProducts.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="btn-outline"
              >
                <Trash2 size={14} />
                <span>Clear</span>
              </button>
            )}
          </form>
        </div>

        {compareProducts.length < 2 && (
          <div
            className="surface-panel"
            style={{
              background: '#EFF6FF',
              borderColor: '#BFDBFE',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#0B356E', fontWeight: 600, fontSize: 14 }}>
              <Scale size={18} />
              <span>
                Select at least 2 products (up to 4) using the dropdown above or from any product page to compare side-by-side.
              </span>
            </div>
            <Link to="/categories" className="btn-primary" style={{ padding: '8px 16px', fontSize: 13 }}>
              Browse Catalogue
            </Link>
          </div>
        )}

        {compareProducts.length > 0 && (
          <div className="compare-table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="compare-label-col">Specification</th>
                  {compareProducts.map((product) => (
                    <th key={product.id} className="compare-product-col">
                      <button
                        type="button"
                        className="compare-remove-btn"
                        onClick={() => removeCompare(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <X size={14} />
                      </button>
                      <Link to={`/product/${product.id}`} className="compare-product-head">
                        <img src={product.image} alt={product.name} />
                        <div className="compare-product-name">{product.name}</div>
                        <span className="compare-wattage-pill">{product.wattage}</span>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specRows.map((row) => (
                  <tr key={row.label} className={row.highlight ? 'compare-row-highlight' : ''}>
                    <td className="compare-label-col">{row.label}</td>
                    {compareProducts.map((product) => (
                      <td key={product.id}>{row.render(product)}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="compare-label-col">Action</td>
                  {compareProducts.map((product) => (
                    <td key={product.id}>
                      <Link
                        to={`/enquiry?product=${encodeURIComponent(product.name)}`}
                        className="btn-danger"
                        style={{ padding: '9px 14px', fontSize: 13, width: '100%' }}
                      >
                        <Mail size={14} />
                        <span>Enquire</span>
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
