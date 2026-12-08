import React from 'react';

export function BrandLogo({ compact = false, light = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 8 : 11 }}>
      {/* Circular navy mark with red lightning bolt */}
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20c0-3.2-.75-6.224-2.087-8.9"
          stroke={light ? '#FFFFFF' : '#0B356E'}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M27.5 11L15 26h9.5l-3 11L34 22h-9.5l3-11z"
          fill="#DC2626"
        />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: compact ? 19 : 24,
            lineHeight: 1.05,
            letterSpacing: '0.02em',
            color: light ? '#FFFFFF' : '#0B356E',
          }}
        >
          SINDHU
        </span>
        <span
          style={{
            background: '#F5C518',
            color: '#0F172A',
            fontWeight: 800,
            fontSize: compact ? 7.5 : 9.2,
            letterSpacing: '0.06em',
            padding: '2px 7px',
            borderRadius: '999px',
            marginTop: 2,
            whiteSpace: 'nowrap',
          }}
        >
          ELECTRICALS &amp; POWER SOLUTIONS
        </span>
      </div>
    </div>
  );
}
