import React from 'react';

const plans = [
  {
    name: 'Strategic Advisor',
    tag: null,
    price: '$25k–30k',
    period: '/ month',
    time: '2–3 days / week',
    sla: '24 business hours',
    includes: [
      'Strategic clarity & business diagnostics',
      'Decision frameworks & priority setting',
      'Data strategy & metrics design',
      'AI opportunity assessment',
      'Ongoing strategic guidance',
    ],
    deliverables: [
      'Strategic clarity reports & dashboards',
      'Decision frameworks & priority maps',
      'AI & data roadmap',
    ],
    best: 'Business owners who need Fortune 500-grade strategy without the Fortune 500 price tag.',
    featured: false,
  },
  {
    name: 'Embedded Advisor',
    tag: 'Recommended',
    price: '$35k–45k',
    period: '/ month',
    time: '3–4 days / week',
    sla: 'Same business day',
    includes: [
      'Everything in Strategic Advisor',
      'Revenue opportunity identification & design',
      'AI governance & implementation strategy',
      'Executive-grade business intelligence',
      'Cross-functional strategic alignment',
      'Leadership team collaboration',
    ],
    deliverables: [
      'Revenue architecture & opportunity maps',
      'AI strategy & governance frameworks',
      'Complete decision architecture',
      'Quarterly strategic reviews',
    ],
    best: 'Growing businesses, AI strategy rollout, high-stakes strategic transformation.',
    featured: true,
  },
  {
    name: 'Project-Based',
    tag: null,
    price: '$75k–300k',
    period: '',
    time: 'Scope-dependent',
    sla: 'Defined in SOW',
    includes: [
      'Strategic assessment & opportunity mapping',
      'Framework design & recommendations',
      'Implementation roadmap',
      'AI & data strategy development',
      'Knowledge transfer & documentation',
    ],
    deliverables: [
      'Strategic framework & playbook',
      'AI/data roadmap & governance plan',
      'Implementation documentation',
      'Team training & capability transfer',
    ],
    best: 'Defined challenges: AI strategy, revenue architecture, growth planning, data strategy.',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: '120px 60px', background: '#080808' }}>
      <div className="reveal" style={{ marginBottom: 80 }}>
        <div className="section-label">Investment</div>
        <h2 className="section-title">
          Choose your<br /><em>engagement</em>
        </h2>
      </div>

      <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
        {plans.map((p) => (
          <div key={p.name} className="reveal" style={{
            background: p.featured ? '#1a1a1a' : '#161616',
            padding: '56px 40px',
            position: 'relative',
            border: p.featured ? '1px solid #c9a84c' : '1px solid transparent',
          }}>
            {p.tag && (
              <div style={{
                position: 'absolute', top: -1, left: '50%',
                transform: 'translateX(-50%)',
                background: '#c9a84c', color: '#080808',
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                padding: '6px 20px',
              }}>{p.tag}</div>
            )}

            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 10,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: p.featured ? '#c9a84c' : '#888',
              marginBottom: 24, marginTop: p.tag ? 16 : 0,
            }}>{p.name}</div>

            <div style={{ marginBottom: 40 }}>
              <span style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 48,
                fontWeight: 300, color: '#f0ede8', lineHeight: 1,
              }}>{p.price}</span>
              {p.period && (
                <span style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 12,
                  color: '#888', marginLeft: 8,
                }}>{p.period}</span>
              )}
            </div>

            <div style={{ marginBottom: 40 }}>
              {[
                { label: 'Time', value: p.time },
                { label: 'Response', value: p.sla },
              ].map(m => (
                <div key={m.label} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '12px 0', borderBottom: '1px solid #2a2a2a',
                }}>
                  <span style={{
                    fontFamily: 'DM Mono, monospace', fontSize: 10,
                    color: '#888', letterSpacing: '0.1em',
                  }}>{m.label}</span>
                  <span style={{
                    fontFamily: 'DM Mono, monospace', fontSize: 11,
                    color: '#888',
                  }}>{m.value}</span>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 32 }}>
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#888', marginBottom: 16,
              }}>Includes</div>
              {p.includes.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, marginBottom: 10,
                  alignItems: 'flex-start',
                }}>
                  <span style={{ color: '#c9a84c', fontSize: 10, marginTop: 4 }}>◆</span>
                  <span style={{
                    fontSize: 14, color: '#888', lineHeight: 1.5, fontWeight: 300,
                  }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 40 }}>
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#888', marginBottom: 16,
              }}>Deliverables</div>
              {p.deliverables.map((d, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, marginBottom: 10,
                  alignItems: 'flex-start',
                }}>
                  <span style={{ color: '#c9a84c', fontSize: 10, marginTop: 4 }}>●</span>
                  <span style={{
                    fontSize: 14, color: '#888', lineHeight: 1.5, fontWeight: 300,
                  }}>{d}</span>
                </div>
              ))}
            </div>

            <div style={{
              background: '#111', padding: 20, marginBottom: 32,
              borderLeft: '2px solid #2a2a2a',
            }}>
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                color: '#888', letterSpacing: '0.1em', marginBottom: 8,
              }}>Best for</div>
              <p style={{ fontSize: 14, color: '#888', lineHeight: 1.6, fontWeight: 300 }}>
                {p.best}
              </p>
            </div>

            <a href="https://calendly.com/jayburgessjr/long-meet" target="_blank" rel="noreferrer" className={p.featured ? 'btn-primary' : 'btn-secondary'}
              style={{ display: 'block', textAlign: 'center' }}>
              Get Started
            </a>
          </div>
        ))}
      </div>

      {/* All engagements */}
      <div className="reveal" style={{
        marginTop: 80, background: '#111', padding: '56px 48px',
        borderTop: '1px solid #2a2a2a',
      }}>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 10,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#c9a84c', marginBottom: 32,
        }}>All Engagements Include</div>
        <div className="pricing-all-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24,
        }}>
          {[
            'Fortune 500-grade strategy, accessible to every business',
            'Actionable insights, not slide decks',
            'Frameworks that outlast the engagement',
            'AI & data strategy grounded in business reality',
            'Strategic partnership, not vendor relationship',
            'Clarity that compounds over time',
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span style={{ color: '#c9a84c', fontSize: 10, marginTop: 4, flexShrink: 0 }}>◆</span>
              <span style={{ fontSize: 15, color: '#888', lineHeight: 1.6, fontWeight: 300 }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
