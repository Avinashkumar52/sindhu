import React from 'react';

export function BrandLogo({ compact = false, light = false }) {
  return (
    <span
      className={`brand-logo-wrap ${compact ? 'is-compact' : ''} ${light ? 'is-light' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexShrink: 0,
        background: light ? '#FFFFFF' : 'transparent',
        padding: light ? '10px 16px' : 0,
        borderRadius: light ? 12 : 0,
        boxShadow: light ? '0 4px 14px rgba(0, 0, 0, 0.14)' : 'none',
      }}
    >
      <img
        src="/images/sindhu-logo.png"
        alt="SINDHU ELECTRICALS & SMART HOME SOLUTIONS"
        className="brand-logo-img"
      />
    </span>
  );
}
