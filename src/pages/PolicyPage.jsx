import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft, FileText, ShieldCheck, ArrowRight } from 'lucide-react';
import {
  POLICIES,
  CUSTOMER_POLICIES,
  BUSINESS_LEGAL_POLICIES,
  POLICY_NOTICE,
  POLICY_STATUTORY_NOTE,
  findPolicyBySlug,
} from '../data/policiesData';

function PolicyDocumentBlock({ policy }) {
  return (
    <article className="surface-panel policy-doc-card">
      <div className="policy-part-eyebrow">{policy.part} — {policy.partLabel}</div>
      <div className="policy-doc-heading-row">
        <span className="policy-num-badge">{policy.number}</span>
        <h2 className="policy-doc-title">{policy.title}</h2>
      </div>

      {policy.intro && <p className="policy-doc-intro">{policy.intro}</p>}

      {policy.table && (
        <div className="policy-table-wrap">
          <table className="policy-table">
            <thead>
              <tr>
                {policy.table.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {policy.table.rows.map((row) => (
                <tr key={row[0]}>
                  <td className="policy-table-key">{row[0]}</td>
                  <td>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {policy.bullets && policy.bullets.length > 0 && (
        <ul className="policy-bullet-list">
          {policy.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {policy.subsections &&
        policy.subsections.map((sub) => (
          <div key={sub.heading} className="policy-subsection">
            <h3>{sub.heading}</h3>
            <ul className="policy-bullet-list">
              {sub.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

      {policy.footerNote && <p className="policy-footer-note">{policy.footerNote}</p>}
    </article>
  );
}

export function PolicyPage() {
  const { slug } = useParams();
  const isAllView = slug === 'all';
  const activePolicy = isAllView ? null : findPolicyBySlug(slug) || POLICIES[0];
  const activeIdx = activePolicy
    ? POLICIES.findIndex((p) => p.slug === activePolicy.slug)
    : -1;
  const prevPolicy = activeIdx > 0 ? POLICIES[activeIdx - 1] : null;
  const nextPolicy =
    activeIdx >= 0 && activeIdx < POLICIES.length - 1 ? POLICIES[activeIdx + 1] : null;

  return (
    <div className="page-container">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/policies">Policies &amp; Terms</Link>
          <ChevronRight size={14} />
          <span className="current">
            {isAllView ? 'All Policies (01–11)' : activePolicy.title}
          </span>
        </nav>

        {/* Top Header Card */}
        <div className="policy-hero-banner">
          <div>
            <div className="policy-hero-brand">SINDHU ELECTRICALS</div>
            <div className="policy-hero-subbrand">Electrical · Home Automation</div>
            <h1 className="policy-hero-title">
              {isAllView
                ? 'Customer Policies & Business Terms'
                : `${activePolicy.part} — ${activePolicy.partLabel}`}
            </h1>
            <p className="policy-hero-desc">
              {isAllView
                ? 'Complete customer policies, warranty conditions, cancellation rules, bulk order terms, payment schedule, and credit guidelines.'
                : activePolicy.partDescription}
            </p>
          </div>
          <Link
            to={isAllView ? `/policies/${POLICIES[0].slug}` : '/policies/all'}
            className="policy-viewall-btn"
          >
            <FileText size={16} />
            <span>{isAllView ? 'View Individual Policy' : 'View All 11 Policies'}</span>
          </Link>
        </div>

        <div className="policy-notice-box">
          <ShieldCheck size={18} style={{ flexShrink: 0, color: '#0B356E' }} />
          <span>{POLICY_NOTICE}</span>
        </div>

        <div className="policy-layout">
          {/* Left Navigation Menu */}
          <aside className="policy-sidebar" aria-label="Policy navigation">
            <div className="policy-nav-group">
              <div className="policy-nav-heading">Customer Policies</div>
              {CUSTOMER_POLICIES.map((p) => {
                const isActive = !isAllView && activePolicy.slug === p.slug;
                return (
                  <Link
                    key={p.slug}
                    to={`/policies/${p.slug}`}
                    className={`policy-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="policy-nav-num">{p.number}</span>
                    <span>{p.title}</span>
                    <ChevronRight size={14} className="policy-nav-arrow" />
                  </Link>
                );
              })}
            </div>

            <div className="policy-nav-group">
              <div className="policy-nav-heading">Business &amp; Legal</div>
              {BUSINESS_LEGAL_POLICIES.map((p) => {
                const isActive = !isAllView && activePolicy.slug === p.slug;
                return (
                  <Link
                    key={p.slug}
                    to={`/policies/${p.slug}`}
                    className={`policy-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="policy-nav-num">{p.number}</span>
                    <span>{p.title}</span>
                    <ChevronRight size={14} className="policy-nav-arrow" />
                  </Link>
                );
              })}
            </div>
          </aside>

          {/* Main Policy Content */}
          <main className="policy-main">
            {isAllView ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {POLICIES.map((p) => (
                  <PolicyDocumentBlock key={p.slug} policy={p} />
                ))}
              </div>
            ) : (
              <>
                <PolicyDocumentBlock policy={activePolicy} />

                <div className="policy-pager">
                  {prevPolicy ? (
                    <Link to={`/policies/${prevPolicy.slug}`} className="btn-outline">
                      <ChevronLeft size={15} />
                      <span>
                        {prevPolicy.number}. {prevPolicy.title}
                      </span>
                    </Link>
                  ) : (
                    <span />
                  )}

                  {nextPolicy && (
                    <Link to={`/policies/${nextPolicy.slug}`} className="btn-primary">
                      <span>
                        {nextPolicy.number}. {nextPolicy.title}
                      </span>
                      <ArrowRight size={15} />
                    </Link>
                  )}
                </div>
              </>
            )}

            <div className="policy-statutory-footer">
              <p>{POLICY_STATUTORY_NOTE}</p>
              <Link to="/contact" className="panel-link">
                <span>Questions? Contact Sindhu Electricals</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
