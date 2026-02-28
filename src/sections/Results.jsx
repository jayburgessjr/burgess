import React from 'react';

const results = [
  { num: '$50M+', label: 'Verified client results delivered' },
  { num: '86%',   label: 'Faster decision turnaround' },
  { num: '37%',   label: 'Project completion improvement' },
  { num: '$2.7M', label: 'Operational savings in 6 months' },
];

export default function Results() {
  return (
    <section id="results" style={{ padding: '120px 60px', background: '#111111' }}>
      <div className="reveal" style={{ marginBottom: 64 }}>
        <div className="section-label">Results</div>
        <h2 className="section-title">
          The numbers<br /><em>speak clearly</em>
        </h2>
      </div>

      <div className="results-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 }}>
        {results.map((r) => (
          <div key={r.num} className="reveal" style={{
            background: '#161616', padding: '48px 40px',
            textAlign: 'center', position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: '50%',
              transform: 'translateX(-50%)',
              width: 40, height: 2, background: '#c9a84c',
            }} />
            <div style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 56,
              fontWeight: 300, color: '#c9a84c', lineHeight: 1, marginBottom: 12,
            }}>{r.num}</div>
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 11,
              letterSpacing: '0.15em', textTransform: 'uppercase', color: '#444',
            }}>{r.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
