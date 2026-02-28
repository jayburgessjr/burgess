import React from 'react';

const goodFit = [
  "You're making important decisions based on gut instinct instead of clear data.",
  "Revenue feels flat and you can't see where the next growth is coming from.",
  "AI is everywhere in the news but nowhere in your strategy.",
  "Growth is creating more complexity and overhead, not more profit.",
  "You know you need Fortune 500-grade strategy but can't afford Fortune 500 consultants.",
  "You want a strategic partner, not just another vendor.",
];

const notFit = [
  "You're looking for someone to run your day-to-day operations.",
  "You want a quick fix without strategic thinking.",
  "You're not ready to make decisions based on what the data shows.",
  "You need a full-time employee, not a strategic advisor.",
];

export default function GoodFit() {
  return (
    <section id="fit" style={{ padding: '120px 60px', background: '#080808' }}>
      <div className="reveal" style={{ marginBottom: 80 }}>
        <div className="section-label">Good Fit</div>
        <h2 className="section-title">
          Is this right<br /><em>for you?</em>
        </h2>
      </div>

      <div className="goodfit-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
        {/* Good Fit */}
        <div className="reveal" style={{ background: '#161616', padding: '56px 48px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#c9a84c', marginBottom: 40,
          }}>
            <span style={{ fontSize: 18 }}>✓</span> This Is Right If
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {goodFit.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <span style={{
                  color: '#c9a84c', flexShrink: 0,
                  fontFamily: 'DM Mono, monospace', fontSize: 12,
                  marginTop: 2,
                }}>◆</span>
                <p style={{ fontSize: 17, color: '#c8c8c8', lineHeight: 1.6, fontWeight: 300 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Not a Fit */}
        <div className="reveal" style={{ background: '#111111', padding: '56px 48px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#444', marginBottom: 40,
          }}>
            <span style={{ fontSize: 18 }}>✗</span> This Won't Work If
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {notFit.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <span style={{
                  color: '#444', flexShrink: 0,
                  fontFamily: 'DM Mono, monospace', fontSize: 12,
                  marginTop: 2,
                }}>—</span>
                <p style={{ fontSize: 17, color: '#666', lineHeight: 1.6, fontWeight: 300 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 56, padding: '32px', background: '#1a1a1a',
            borderLeft: '2px solid #c9a84c',
          }}>
            <p style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 20,
              fontStyle: 'italic', color: '#888', lineHeight: 1.6, fontWeight: 300,
            }}>
              "He sees patterns and opportunities we can't see from inside."
            </p>
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 10,
              letterSpacing: '0.15em', color: '#444',
              textTransform: 'uppercase', marginTop: 16,
            }}>— CEO, Growth-Stage SaaS</div>
          </div>
        </div>
      </div>
    </section>
  );
}
