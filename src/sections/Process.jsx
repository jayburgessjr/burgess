import React from 'react';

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

export default function Process() {
  return (
    <section id="process" style={{ padding: '120px 60px', background: '#080808' }}>
      <div className="reveal" style={{ marginBottom: 80 }}>
        <div className="section-label">How We Work</div>
        <h2 className="section-title">
          Simple.<br /><em>Deliberate.</em> Effective.
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {steps.map((s, i) => (
          <div key={s.num} className="reveal process-step" style={{
            display: 'grid',
            gridTemplateColumns: '80px 200px 1fr',
            gap: 60, alignItems: 'start',
            padding: '56px 0',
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
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#c9a84c',
              }}>{s.timeline}</div>
            </div>
            <p className="process-step-desc" style={{
              fontSize: 17, color: '#888', lineHeight: 1.8,
              fontWeight: 300, paddingTop: 8,
            }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
