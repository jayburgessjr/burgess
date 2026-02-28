import React from 'react';

const CALENDLY = 'https://calendly.com/jayburgessjr/long-meet';

const services = [
  {
    num: '01',
    title: 'Strategic Clarity',
    tagline: 'See what\'s really happening in your business.',
    desc: 'Most businesses have data. Very few have clarity. We dig into your metrics, operations, and competitive landscape to surface exactly what\'s driving performance — and what\'s holding it back. The result is a business clarity map that tells the truth.',
    deliverables: [
      'Business clarity map — a complete picture of where you stand',
      'Revenue opportunity assessment — where the money is hiding',
      'Data & AI readiness evaluation — what you can build on',
      'Priority matrix — what to fix first and why',
    ],
    best: 'Businesses stuck on a plateau, owners who feel like they\'re flying blind, or any company before a major strategic decision.',
  },
  {
    num: '02',
    title: 'Decision Frameworks',
    tagline: 'Stop guessing. Know what to do, when, and why.',
    desc: 'Every important decision in your business deserves a process, not a gut check. We build structured decision frameworks tailored to your business, your team, and your goals — so the right call becomes obvious, and execution accelerates.',
    deliverables: [
      'Decision framework architecture — structured logic for every key choice',
      'Priority maps — what to do first, second, and never',
      'Strategic playbooks — repeatable systems for recurring decisions',
      'Executive alignment — getting your leadership team on the same page',
    ],
    best: 'Leadership teams that disagree constantly, businesses scaling too fast to keep up, or any organization where decisions take too long.',
  },
  {
    num: '03',
    title: 'Revenue Architecture',
    tagline: 'New revenue streams hiding in your data and operations.',
    desc: 'Revenue isn\'t just about selling more. It\'s about designing your business so that profit compounds. We analyze your data, your customers, and your operations to find revenue opportunities you\'re currently leaving on the table — then build the architecture to capture them.',
    deliverables: [
      'Revenue opportunity map — hidden sources identified and quantified',
      'Growth architecture — the model for capturing new revenue',
      'Profit optimization plan — margin improvement without growth',
      'Customer value analysis — who your most valuable clients really are',
    ],
    best: 'Businesses with flat or declining margins, companies that have grown but not profitably, or any owner who suspects they\'re leaving money on the table.',
  },
  {
    num: '04',
    title: 'AI & Data Strategy',
    tagline: 'Practical AI that creates real business value — not hype.',
    desc: 'AI isn\'t magic. But applied correctly to your actual business context, it\'s a genuine competitive advantage. We design AI and data strategies grounded in your business reality — not theoretical frameworks or vendor talking points — then build the governance structure to execute safely.',
    deliverables: [
      'AI opportunity assessment — where AI actually helps your business',
      'Data strategy & architecture — the foundation everything else needs',
      'AI roadmap — phased implementation you can actually execute',
      'Governance frameworks — how to use AI safely and responsibly',
    ],
    best: 'Businesses curious about AI but overwhelmed by the hype, companies with messy data they can\'t act on, or organizations planning a digital transformation.',
  },
];

const steps = [
  {
    num: '01', title: 'Assess', timeline: 'Weeks 1–2',
    desc: 'Deep dive into your business — data, operations, strategy, and competitive landscape. I find where the opportunities and gaps are hiding.',
  },
  {
    num: '02', title: 'Strategize', timeline: 'Weeks 2–3',
    desc: 'Build your strategic framework — decision structures, data strategy, AI roadmap, and revenue opportunities tailored to your business.',
  },
  {
    num: '03', title: 'Guide & Iterate', timeline: 'Ongoing',
    desc: 'Ongoing strategic partnership — I stay engaged to help you execute, adjust as conditions change, and capture new opportunities as they emerge.',
  },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      <section style={{
        minHeight: '55vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '140px 60px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 50% 60% at 60% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 800 }}>
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: '#c9a84c', marginBottom: 32,
          }}>Services</div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif', fontWeight: 300,
            fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            What we<br /><em style={{ fontStyle: 'italic', color: '#c9a84c' }}>deliver</em>
          </h1>
          <p style={{
            fontSize: 'clamp(17px, 2vw, 20px)', color: '#888888',
            maxWidth: 560, marginTop: 32, fontWeight: 300, lineHeight: 1.8,
          }}>
            Four core service areas, each designed to give you a specific,
            compounding advantage. Every engagement is built for your business —
            not a template.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((s, i) => (
        <section key={s.num} style={{
          padding: '100px 60px',
          background: i % 2 === 0 ? '#111111' : '#080808',
          borderTop: '1px solid #2a2a2a',
        }}>
          <div className="perspective-grid reveal" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start',
          }}>
            <div>
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.2em', color: '#c9a84c', marginBottom: 16,
              }}>{s.num}</div>
              <h2 style={{
                fontFamily: 'Cormorant Garamond, serif', fontWeight: 300,
                fontSize: 'clamp(36px, 4vw, 52px)', lineHeight: 1.1,
                letterSpacing: '-0.02em', marginBottom: 16,
              }}>{s.title}</h2>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 20,
                fontStyle: 'italic', color: '#c9a84c', marginBottom: 32, fontWeight: 300,
              }}>{s.tagline}</div>
              <p style={{ fontSize: 17, color: '#888', lineHeight: 1.9, fontWeight: 300 }}>
                {s.desc}
              </p>
            </div>

            <div>
              <div style={{
                background: '#1a1a1a', border: '1px solid #2a2a2a', padding: '40px',
                marginBottom: 24,
              }}>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 10,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: '#c9a84c', marginBottom: 24,
                }}>Deliverables</div>
                {s.deliverables.map((d, di) => (
                  <div key={di} style={{
                    display: 'flex', gap: 14, marginBottom: 16, alignItems: 'flex-start',
                  }}>
                    <span style={{ color: '#c9a84c', fontSize: 10, marginTop: 4, flexShrink: 0 }}>◆</span>
                    <span style={{ fontSize: 15, color: '#c8c8c8', lineHeight: 1.6, fontWeight: 300 }}>
                      {d}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{
                background: '#111', padding: '24px 32px', borderLeft: '2px solid #2a2a2a',
              }}>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 10,
                  color: '#444', letterSpacing: '0.1em', marginBottom: 8,
                }}>Best for</div>
                <p style={{ fontSize: 15, color: '#666', lineHeight: 1.7, fontWeight: 300 }}>
                  {s.best}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section style={{ padding: '100px 60px', background: '#161616', borderTop: '1px solid #2a2a2a' }}>
        <div className="reveal" style={{ marginBottom: 72 }}>
          <div className="section-label">How We Work</div>
          <h2 className="section-title">
            Simple.<br /><em>Deliberate.</em> Effective.
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {steps.map((s, i) => (
            <div key={s.num} className="reveal process-step" style={{
              display: 'grid', gridTemplateColumns: '80px 200px 1fr',
              gap: 60, alignItems: 'start', padding: '56px 0',
              borderBottom: i < steps.length - 1 ? '1px solid #2a2a2a' : 'none',
            }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 72,
                fontWeight: 300, color: '#2a2a2a', lineHeight: 1,
              }}>{s.num}</div>
              <div>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: 28,
                  fontWeight: 400, marginBottom: 8,
                }}>{s.title}</div>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 10,
                  letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a84c',
                }}>{s.timeline}</div>
              </div>
              <p className="process-step-desc" style={{
                fontSize: 17, color: '#888', lineHeight: 1.8, fontWeight: 300, paddingTop: 8,
              }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{
        padding: '120px 60px', background: '#080808',
        borderTop: '1px solid #2a2a2a', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)',
        }} />
        <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: 32 }}>
          Get Started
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
          <a href="/pricing" className="btn-secondary">
            View Pricing
          </a>
        </div>
      </section>
    </main>
  );
}
