import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ShieldCheck, ExternalLink } from 'lucide-react';
import { POLICY_NOTICE, findPolicyBySlug } from '../data/policiesData';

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
    <div className={`terms-consent-box ${compact ? 'is-compact' : ''} ${checked ? 'is-accepted' : ''}`}>
      <div className="terms-consent-notice">
        <ShieldCheck size={15} style={{ flexShrink: 0, color: '#0B356E', marginTop: 1 }} />
        <span>{POLICY_NOTICE}</span>
      </div>

      <div className="terms-consent-links">
        <button
          type="button"
          className="terms-read-toggle"
          onClick={() => setShowPreview((v) => !v)}
          aria-expanded={showPreview}
        >
          <span>{showPreview ? 'Hide Terms & Conditions' : 'Read Terms & Conditions'}</span>
          {showPreview ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        <Link
          to="/policies/terms-conditions"
          className="terms-full-link"
          onClick={onNavigateFull}
        >
          <span>Full Policy</span>
          <ExternalLink size={12} />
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

      <label className="terms-checkbox-label">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>I have read and agree to the Terms &amp; Conditions before sending my quotation.</span>
      </label>

      {!checked && (
        <div className="terms-required-hint">
          Please read &amp; tick the checkbox above to send your quotation.
        </div>
      )}
    </div>
  );
}
