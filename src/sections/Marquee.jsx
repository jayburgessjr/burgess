import React from 'react';

const items = [
  'Strategic Advisory','Profit Intelligence','AI Strategy',
  'Data Architecture','Decision Intelligence','Revenue Architecture',
  'Business Transformation','Fractional CDO',
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div style={{ background: '#c9a84c', padding: '20px 0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', animation: 'marquee 24s linear infinite', whiteSpace: 'nowrap' }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#080808', padding: '0 48px', flexShrink: 0,
          }}>
            {item} <span style={{ color: 'rgba(0,0,0,0.3)' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
