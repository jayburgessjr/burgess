import React from 'react';

const CALENDLY = 'https://calendly.com/jayburgessjr/long-meet';

const credentials = [
  { label: 'Years of experience',          value: '15+' },
  { label: 'Verified client results',      value: '$50M+' },
  { label: 'Faster decision turnaround',   value: '86%' },
  { label: 'Enterprise brands served',     value: 'Walmart · Adobe' },
  { label: 'Base',                         value: 'Los Angeles, CA' },
];

const principles = [
  {
    title: 'Clarity over complexity',
    desc: 'Most businesses drown in data and starve for insight. I cut through the noise to show you what actually matters — and what to do about it.',
  },
  {
    title: 'Intelligence, not advice',
    desc: 'I don\'t tell you what you want to hear. I show you what\'s true, then help you build a framework to act on it with confidence.',
  },
  {
    title: 'Accessible to every business',
    desc: 'Fortune 500 strategy isn\'t reserved for Fortune 500 companies. Every business owner deserves the same quality of intelligence.',
  },
  {
    title: 'Powered by Revuity Systems',
    desc: 'Our proprietary data and AI platform transforms raw business data into Profit Intelligence — actionable clarity no spreadsheet can provide.',
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section style={{
        minHeight: '60vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '140px 60px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 800 }}>
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: '#c9a84c', marginBottom: 32,
          }}>About</div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif', fontWeight: 300,
            fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            We get paid<br /><em style={{ fontStyle: 'italic', color: '#c9a84c' }}>to think.</em>
          </h1>
          <p style={{
            fontSize: 'clamp(17px, 2vw, 20px)', color: '#888888',
            maxWidth: 540, marginTop: 32, fontWeight: 300, lineHeight: 1.8,
          }}>
            Burgess Associates is a strategic advisory firm built on one premise:
            the best decisions come from clarity, not complexity.
          </p>
        </div>
      </section>

      {/* Bio + Credentials */}
      <section style={{ padding: '100px 60px', background: '#111111' }}>
        <div className="about-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100, alignItems: 'start',
        }}>
          <div className="reveal">
            <div className="section-label">The Advisor</div>
            <h2 className="section-title" style={{ marginBottom: 40 }}>
              Jay Burgess
            </h2>
            <p style={{ color: '#c8c8c8', fontSize: 18, lineHeight: 1.9, marginBottom: 24, fontWeight: 300 }}>
              For 15+ years, I've worked at the intersection of strategy, data, and AI — first inside
              Fortune 500 organizations, then as an independent advisor to businesses of every scale.
            </p>
            <p style={{ color: '#c8c8c8', fontSize: 18, lineHeight: 1.9, marginBottom: 24, fontWeight: 300 }}>
              I've helped companies from enterprise brands to owner-operated small businesses find hidden
              revenue, make faster decisions, and build the strategic clarity that compounds over time.
            </p>
            <p style={{ color: '#c8c8c8', fontSize: 18, lineHeight: 1.9, marginBottom: 40, fontWeight: 300 }}>
              Based in Los Angeles, I serve clients across the country and around the world — businesses
              that are serious about growth and ready to see things clearly.
            </p>
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn-primary">
              Schedule a Conversation
            </a>
          </div>

          <div className="reveal">
            <div style={{
              background: '#1a1a1a', border: '1px solid #2a2a2a',
              padding: 48, position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0,
                width: 3, height: '100%',
                background: 'linear-gradient(to bottom, #c9a84c, transparent)',
              }} />
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: '#c9a84c', marginBottom: 32,
              }}>Credentials</div>
              {credentials.map((c, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', padding: '18px 0',
                  borderBottom: i < credentials.length - 1 ? '1px solid #2a2a2a' : 'none',
                }}>
                  <span style={{
                    fontFamily: 'DM Mono, monospace', fontSize: 11,
                    color: '#444', letterSpacing: '0.1em',
                  }}>{c.label}</span>
                  <span style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: 20, fontWeight: 400, color: '#f0ede8',
                  }}>{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section style={{ padding: '100px 60px', background: '#080808' }}>
        <div className="reveal" style={{ marginBottom: 72 }}>
          <div className="section-label">How I Work</div>
          <h2 className="section-title">
            Principles that<br /><em>drive every engagement</em>
          </h2>
        </div>
        <div className="services-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2,
        }}>
          {principles.map((p, i) => (
            <div key={i} className="reveal" style={{
              background: '#161616', padding: '48px',
              borderLeft: i % 2 === 0 ? '2px solid #c9a84c' : '2px solid #2a2a2a',
            }}>
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 26,
                fontWeight: 400, marginBottom: 16,
              }}>{p.title}</h3>
              <p style={{ fontSize: 16, color: '#888', lineHeight: 1.8, fontWeight: 300 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Revuity Systems */}
      <section style={{ padding: '100px 60px', background: '#111111' }}>
        <div className="perspective-grid reveal" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100, alignItems: 'center',
        }}>
          <div>
            <div className="section-label">Technology</div>
            <h2 className="section-title" style={{ marginBottom: 32 }}>
              Powered by<br /><em>Revuity Systems</em>
            </h2>
            <p style={{ color: '#c8c8c8', fontSize: 18, lineHeight: 1.9, marginBottom: 24, fontWeight: 300 }}>
              Revuity Systems is our proprietary data and AI platform. It's what separates
              a strategic opinion from strategic intelligence.
            </p>
            <p style={{ color: '#888', fontSize: 17, lineHeight: 1.9, fontWeight: 300 }}>
              Where traditional consultants bring experience and slide decks, Revuity brings
              data architecture, AI modeling, and real-time business intelligence — turning
              your raw data into the clarity you need to act with confidence.
            </p>
          </div>
          <div style={{
            background: '#1a1a1a', border: '1px solid #2a2a2a', padding: '48px',
          }}>
            {[
              { label: 'Profit Intelligence', desc: 'Surface hidden revenue and margin opportunities in your existing data.' },
              { label: 'Decision Architecture', desc: 'Build structured frameworks that eliminate gut-check decisions.' },
              { label: 'AI Integration', desc: 'Practical AI deployment that creates real business value, not hype.' },
              { label: 'Strategic Dashboards', desc: 'Real-time visibility into the metrics that actually drive your business.' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', gap: 20, padding: '20px 0',
                borderBottom: i < 3 ? '1px solid #2a2a2a' : 'none',
                alignItems: 'flex-start',
              }}>
                <span style={{ color: '#c9a84c', fontSize: 10, marginTop: 6, flexShrink: 0 }}>◆</span>
                <div>
                  <div style={{
                    fontFamily: 'DM Mono, monospace', fontSize: 11,
                    letterSpacing: '0.1em', color: '#f0ede8', marginBottom: 6,
                  }}>{item.label}</div>
                  <div style={{ fontSize: 15, color: '#666', lineHeight: 1.6, fontWeight: 300 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{
        padding: '120px 60px', background: '#161616',
        borderTop: '1px solid #2a2a2a', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)',
        }} />
        <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: 32 }}>
          Start Here
        </div>
        <h2 className="section-title reveal" style={{ marginBottom: 24, position: 'relative' }}>
          Ready to see your<br />business <em>clearly?</em>
        </h2>
        <p className="reveal" style={{
          fontSize: 19, color: '#888', marginBottom: 56, fontWeight: 300, position: 'relative',
        }}>
          One conversation. No obligation. Just clarity.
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
      </section>
    </main>
  );
}
