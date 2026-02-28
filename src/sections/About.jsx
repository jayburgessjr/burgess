import React from 'react';

const stats = [
  { label: 'Verified client results',           value: '$50M+' },
  { label: 'Years of expertise',                value: '15+' },
  { label: 'Avg. decision speed improvement',   value: '86%' },
  { label: 'Project completion lift',           value: '37%' },
  { label: 'Enterprise brands served',          value: 'Walmart · Adobe' },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '120px 60px' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 100, alignItems: 'center',
      }} className="about-grid">

        <div className="reveal">
          <div className="section-label">About</div>
          <h2 className="section-title" style={{ marginBottom: 40 }}>
            We get paid<br /><em>to think.</em>
          </h2>
          <p style={{ color: '#c8c8c8', fontSize: 19, lineHeight: 1.8, marginBottom: 24, fontWeight: 300 }}>
            Burgess Associates is a strategic advisory firm built on one premise:
            the best decisions come from clarity, not complexity.
          </p>
          <p style={{ color: '#c8c8c8', fontSize: 19, lineHeight: 1.8, marginBottom: 24, fontWeight: 300 }}>
            We bring institutional-grade intelligence to businesses of every size —
            from the barber planning a second location to the CEO protecting
            enterprise margin. You deserve Fortune 500-grade strategy without
            the Fortune 500 price tag.
          </p>
          <p style={{ color: '#c8c8c8', fontSize: 19, lineHeight: 1.8, fontWeight: 300 }}>
            Powered by <strong style={{ color: '#f0ede8', fontWeight: 400 }}>Revuity Systems</strong> —
            our proprietary data and AI platform that turns business data into
            Profit Intelligence.
          </p>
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
            }}>Track Record</div>
            {stats.map((s, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', padding: '20px 0',
                borderBottom: i < stats.length - 1 ? '1px solid #2a2a2a' : 'none',
              }}>
                <span style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 11,
                  color: '#444', letterSpacing: '0.1em',
                }}>{s.label}</span>
                <span style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 22, fontWeight: 400, color: '#f0ede8',
                }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
