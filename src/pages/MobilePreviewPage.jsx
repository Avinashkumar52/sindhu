import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone } from 'lucide-react';

export function MobilePreviewPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #E8F2FC 0%, #D4E6FA 100%)',
        padding: '24px 16px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: 460,
          marginBottom: 16,
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#0B356E', fontWeight: 800, fontSize: 16 }}>
          <Smartphone size={20} />
          <span>SINDHU — Mobile View (390px)</span>
        </div>
        <Link
          to="/"
          className="btn-primary"
          style={{ padding: '8px 14px', fontSize: 13 }}
        >
          <Monitor size={15} />
          <span>Desktop View</span>
        </Link>
      </div>

      {/* Phone Bezel Frame */}
      <div
        style={{
          width: 414,
          maxWidth: '100%',
          background: '#0F172A',
          borderRadius: 44,
          padding: 12,
          boxShadow: '0 24px 60px rgba(11, 53, 110, 0.28)',
          border: '3px solid #334155',
        }}
      >
        <div
          style={{
            width: 110,
            height: 22,
            background: '#0F172A',
            borderRadius: 999,
            margin: '2px auto 10px',
          }}
        />
        <iframe
          src="/"
          title="SINDHU Mobile View"
          style={{
            width: '100%',
            height: 760,
            border: 'none',
            borderRadius: 32,
            background: '#FFFFFF',
            display: 'block',
          }}
        />
      </div>
    </div>
  );
}
