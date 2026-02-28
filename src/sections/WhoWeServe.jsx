import React from 'react';

const clients = [
  {
    icon: '✂️',
    title: 'Small Business Owners',
    desc: 'The barber opening a second location. The contractor scaling a team. The salon owner who knows something is wrong but can\'t see it in the numbers. You deserve the same intelligence as a Fortune 500.',
  },
  {
    icon: '🏢',
    title: 'Mid-Market Executives',
    desc: 'CEOs and leadership teams at $5M–$100M companies who need strategic clarity without a $500/hr consultant. Direct access to a senior advisor who tells you the truth.',
  },
  {
    icon: '📈',
    title: 'PE & VC Portfolio Companies',
    desc: 'Investors who need a trusted advisor embedded in their portfolio companies. Fast diagnosis, governance architecture, and profit intelligence that protects your investment.',
  },
  {
    icon: '🤝',
    title: 'Companies Looking to Hire',
    desc: 'Organizations that need senior data and AI leadership without the full-time cost. Fractional Chief Data Officer or AI strategy lead on your terms.',
  },
];

export default function WhoWeServe() {
  return (
    <section id="who" style={{ padding: '120px 60px', background: '#080808' }}>
      <div className="reveal" style={{ marginBottom: 64 }}>
        <div className="section-label">Who We Serve</div>
        <h2 className="section-title">
          Intelligence for<br /><em>every business</em>
        </h2>
      </div>

      <div className="whoweserve-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
        {clients.map((c) => (
          <div key={c.title} className="reveal" style={{
            background: '#161616', padding: '48px',
            display: 'flex', gap: 32, alignItems: 'flex-start',
            transition: 'background 0.3s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#1a1a1a'}
            onMouseLeave={e => e.currentTarget.style.background = '#161616'}
          >
            <div style={{ fontSize: 36, flexShrink: 0, marginTop: 4 }}>{c.icon}</div>
            <div>
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 24,
                fontWeight: 400, marginBottom: 12,
              }}>{c.title}</h3>
              <p style={{ fontSize: 16, color: '#888', lineHeight: 1.7, fontWeight: 300 }}>
                {c.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
