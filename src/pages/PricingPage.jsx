import React from 'react';

const CALENDLY = 'https://calendly.com/jayburgessjr/long-meet';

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

const faqs = [
  {
    q: 'Do you require long-term contracts?',
    a: 'No. Retainer engagements are month-to-month. I earn your continued investment by delivering value every month — not by locking you in.',
  },
  {
    q: 'What makes this different from hiring a consultant?',
    a: 'Traditional consultants deliver a report and leave. I\'m an ongoing strategic partner — embedded in your decisions, adapting as your business evolves. The intelligence compounds over time.',
  },
  {
    q: 'Is the first call really free?',
    a: 'Yes. The first conversation is a no-obligation strategy session. I want to understand your business before either of us decides to move forward. If it\'s not a fit, I\'ll tell you.',
  },
  {
    q: 'What size businesses do you work with?',
    a: 'From single-location small businesses to $100M+ mid-market companies and PE/VC portfolio firms. The intelligence is the same — the application is tailored to your scale.',
  },
  {
    q: 'How quickly do engagements start?',
    a: 'Typically within 1–2 weeks of the initial call. I maintain limited client capacity intentionally, so if timing is urgent, let me know on the call.',
  },
  {
    q: 'What\'s included in "Revuity Systems" access?',
    a: 'Revuity Systems is our proprietary data and AI platform. All engagements include access to relevant capabilities — business intelligence dashboards, AI modeling, and decision intelligence tools — appropriate to your engagement level.',
  },
];

export default function PricingPage() {
  return (
    <main>
      {/* Hero */}
      <section style={{
        minHeight: '50vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '140px 60px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 50% 60% at 65% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 800 }}>
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: '#c9a84c', marginBottom: 32,
          }}>Investment</div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif', fontWeight: 300,
            fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            Choose your<br /><em style={{ fontStyle: 'italic', color: '#c9a84c' }}>engagement</em>
          </h1>
          <p style={{
            fontSize: 'clamp(17px, 2vw, 20px)', color: '#888888',
            maxWidth: 540, marginTop: 32, fontWeight: 300, lineHeight: 1.8,
          }}>
            Three engagement models built for different stages and needs.
            All engagements are month-to-month. No lock-in. No overhead.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section style={{ padding: '80px 60px', background: '#111111', borderTop: '1px solid #2a2a2a' }}>
        <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
          {plans.map((p) => (
            <div key={p.name} className="reveal" style={{
              background: p.featured ? '#1a1a1a' : '#161616',
              padding: '56px 40px', position: 'relative',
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
                color: p.featured ? '#c9a84c' : '#444',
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
                      color: '#444', letterSpacing: '0.1em',
                    }}>{m.label}</span>
                    <span style={{
                      fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#888',
                    }}>{m.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 32 }}>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 10,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#444', marginBottom: 16,
                }}>Includes</div>
                {p.includes.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: '#c9a84c', fontSize: 10, marginTop: 4 }}>◆</span>
                    <span style={{ fontSize: 14, color: '#888', lineHeight: 1.5, fontWeight: 300 }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 40 }}>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 10,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#444', marginBottom: 16,
                }}>Deliverables</div>
                {p.deliverables.map((d, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: '#888', fontSize: 10, marginTop: 4 }}>●</span>
                    <span style={{ fontSize: 14, color: '#666', lineHeight: 1.5, fontWeight: 300 }}>{d}</span>
                  </div>
                ))}
              </div>

              <div style={{
                background: '#111', padding: 20, marginBottom: 32,
                borderLeft: '2px solid #2a2a2a',
              }}>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 10,
                  color: '#444', letterSpacing: '0.1em', marginBottom: 8,
                }}>Best for</div>
                <p style={{ fontSize: 14, color: '#666', lineHeight: 1.6, fontWeight: 300 }}>
                  {p.best}
                </p>
              </div>

              <a
                href={CALENDLY}
                target="_blank"
                rel="noreferrer"
                className={p.featured ? 'btn-primary' : 'btn-secondary'}
                style={{ display: 'block', textAlign: 'center' }}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        {/* All engagements include */}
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
                <span style={{ fontSize: 15, color: '#888', lineHeight: 1.6, fontWeight: 300 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '100px 60px', background: '#080808', borderTop: '1px solid #2a2a2a' }}>
        <div className="reveal" style={{ marginBottom: 72 }}>
          <div className="section-label">FAQ</div>
          <h2 className="section-title">
            Common<br /><em>questions</em>
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 800 }}>
          {faqs.map((faq, i) => (
            <div key={i} className="reveal" style={{
              padding: '40px 0',
              borderBottom: i < faqs.length - 1 ? '1px solid #2a2a2a' : 'none',
            }}>
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 24,
                fontWeight: 400, marginBottom: 16, color: '#f0ede8',
              }}>{faq.q}</h3>
              <p style={{ fontSize: 16, color: '#888', lineHeight: 1.8, fontWeight: 300 }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{
        padding: '120px 60px', background: '#161616',
        borderTop: '1px solid #2a2a2a', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)',
        }} />
        <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: 32 }}>
          Start Here
        </div>
        <h2 className="section-title reveal" style={{ marginBottom: 24, position: 'relative' }}>
          One conversation.<br /><em>No obligation.</em>
        </h2>
        <p className="reveal" style={{
          fontSize: 19, color: '#888', marginBottom: 56, fontWeight: 300, position: 'relative',
        }}>
          The first call is free. Let's find out if we're a fit.
        </p>
        <div className="reveal cta-buttons" style={{
          display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap', position: 'relative',
        }}>
          <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn-primary">
            Book Your Strategy Call
          </a>
          <a href="/services" className="btn-secondary">
            View Services
          </a>
        </div>
        <div className="reveal" style={{
          marginTop: 80, display: 'flex', justifyContent: 'center', gap: 64, flexWrap: 'wrap',
        }}>
          {[
            { label: 'Response Time', value: '24 hours' },
            { label: 'First Call', value: 'No charge' },
            { label: 'Commitment', value: 'Month-to-month' },
          ].map(item => (
            <div key={item.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 28,
                fontWeight: 300, color: '#c9a84c',
              }}>{item.value}</div>
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#444', marginTop: 8,
              }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
