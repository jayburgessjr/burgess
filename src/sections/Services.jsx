import React from 'react';

const services = [
  {
    num: '01',
    title: 'Strategic Clarity',
    desc: 'See what\'s really happening in your business — metrics that tell the truth. We cut through the noise and show you exactly where you stand.',
    outcomes: ['Business clarity map', 'Revenue opportunity assessment', 'Data & AI readiness evaluation'],
  },
  {
    num: '02',
    title: 'Decision Frameworks',
    desc: 'Stop guessing. Know what to do, when, and why. We build decision structures that eliminate ambiguity and accelerate execution.',
    outcomes: ['Decision frameworks', 'Priority maps', 'Strategic playbooks'],
  },
  {
    num: '03',
    title: 'Revenue Architecture',
    desc: 'New revenue streams hiding in your data and operations. We find them, design the model, and map the path to capture.',
    outcomes: ['Revenue opportunity maps', 'Growth architecture', 'Profit optimization'],
  },
  {
    num: '04',
    title: 'AI & Data Strategy',
    desc: 'Practical AI applications that create real business value — not hype. We design AI strategy grounded in your actual business reality.',
    outcomes: ['AI roadmap', 'Data strategy', 'Governance frameworks'],
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: '120px 60px', background: '#111111' }}>
      <div className="reveal" style={{ marginBottom: 80 }}>
        <div className="section-label">Services</div>
        <h2 className="section-title">
          What we<br /><em>deliver</em>
        </h2>
      </div>

      <div className="services-grid" style={{
        display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2,
      }}>
        {services.map((s) => (
          <div key={s.num} className="reveal" style={{
            background: '#161616', padding: '56px 48px',
            position: 'relative', overflow: 'hidden',
            transition: 'background 0.3s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#1e1e1e'}
            onMouseLeave={e => e.currentTarget.style.background = '#161616'}
          >
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 10,
              letterSpacing: '0.2em', color: '#c9a84c', marginBottom: 24,
            }}>{s.num}</div>
            <h3 style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 30,
              fontWeight: 400, lineHeight: 1.2, marginBottom: 16,
            }}>{s.title}</h3>
            <p style={{ fontSize: 16, color: '#888', lineHeight: 1.7, fontWeight: 300 }}>
              {s.desc}
            </p>
            <ul style={{ marginTop: 32, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {s.outcomes.map((o, i) => (
                <li key={i} style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 11,
                  color: '#888', letterSpacing: '0.1em',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <span style={{ color: '#c9a84c' }}>◆</span> {o}
                </li>
              ))}
            </ul>
            {/* Bottom gold bar on hover */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0,
              width: '100%', height: 2, background: '#c9a84c',
              transform: 'scaleX(0)', transformOrigin: 'left',
              transition: 'transform 0.4s ease',
            }} className="service-bar" />
          </div>
        ))}
      </div>
    </section>
  );
}
