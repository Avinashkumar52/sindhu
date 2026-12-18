import React from 'react';

export function BrandLogo({ compact = false, light = false }) {
  const height = compact ? 38 : light ? 44 : 50;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        background: light ? '#FFFFFF' : 'transparent',
        padding: light ? '8px 14px' : 0,
        borderRadius: light ? 12 : 0,
        boxShadow: light ? '0 4px 14px rgba(0, 0, 0, 0.14)' : 'none',
      }}
    >
      <img
        src="/images/sindhu-logo.png"
        alt="SINDHU ELECTRICALS & SMART HOME SOLUTIONS"
        style={{
          height,
          width: 'auto',
          maxWidth: compact ? 170 : 225,
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </span>
  );
}
