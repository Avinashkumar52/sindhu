import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { findPolicyBySlug } from '../data/policiesData';

function ShieldCheckEmblem({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="terms-shield-svg"
    >
      <path
        d="M20 3.5L6.5 9.2V18.8C6.5 27.25 12.26 35.02 20 37C27.74 35.02 33.5 27.25 33.5 18.8V9.2L20 3.5Z"
        fill="#123D79"
      />
      <path
        d="M20 6.2L9.2 10.8V18.8C9.2 25.7 13.78 32.04 20 33.86C26.22 32.04 30.8 25.7 30.8 18.8V10.8L20 6.2Z"
        fill="#0B356E"
      />
      <path
        d="M14.4 20.1L18.2 23.9L25.8 16.3"
        stroke="#FFCF25"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TermsConsentBox({
  checked,
  onChange,
  onNavigateFull,
  compact = false,
}) {
  const [showPreview, setShowPreview] = useState(false);
  const termsPolicy = findPolicyBySlug('terms-conditions');
  const quotationPolicy = findPolicyBySlug('quotation-policy');

  return (
    <div
      className={`terms-split-card ${compact ? 'is-compact' : ''} ${
        checked ? 'is-accepted' : ''
      }`}
    >
      {/* Left Light-Blue Panel with Navy Shield & Yellow Checkmark */}
      <div className="terms-split-left" aria-hidden="true">
        <div className="terms-shield-badge">
          <ShieldCheckEmblem size={compact ? 28 : 34} />
        </div>
      </div>

      {/* Right White Panel */}
      <div className="terms-split-right">
        <div className="terms-split-header">
          <span className="terms-yellow-bar" aria-hidden="true" />
          <h4 className="terms-split-heading">Terms &amp; Conditions</h4>
        </div>

        <div className="terms-links-row">
          <button
            type="button"
            className="terms-inline-action"
            onClick={() => setShowPreview((v) => !v)}
            aria-expanded={showPreview}
          >
            <span>Read Terms</span>
            {showPreview ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          <span className="terms-links-divider" aria-hidden="true" />

          <Link
            to="/policies/terms-conditions"
            className="terms-inline-link"
            onClick={onNavigateFull}
          >
            <span>Full Policy</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {showPreview && (
          <div className="terms-preview-panel">
            {termsPolicy && (
              <>
                <div className="terms-preview-heading">06. {termsPolicy.title}</div>
                <ul>
                  {termsPolicy.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </>
            )}
            {quotationPolicy && (
              <>
                <div className="terms-preview-heading" style={{ marginTop: 8 }}>
                  08. {quotationPolicy.title}
                </div>
                <ul>
                  {quotationPolicy.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        <label className="terms-agree-label">
          <input
            type="checkbox"
            className="terms-native-checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
          />
          <span className={`terms-custom-checkbox ${checked ? 'is-checked' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" className="terms-check-svg">
              <path
                d="M3.5 8.2L6.5 11.2L12.5 5.2"
                stroke="#FFCF25"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="terms-agree-text">
            I have read and agree to the Terms &amp; Conditions.
          </span>
        </label>
      </div>
    </div>
  );
}
