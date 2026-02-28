import React from 'react';

export default function CTA() {
  return (
    <section id="contact" style={{
      padding: '140px 60px', background: '#161616',
      borderTop: '1px solid #2a2a2a', borderBottom: '1px solid #2a2a2a',
      textAlign: 'center', position: 'relative', overflow: 'hidden',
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
        fontSize: 19, color: '#888', marginBottom: 56,
        fontWeight: 300, position: 'relative',
      }}>
        One conversation. No obligation. Just clarity.
      </p>

      <div className="reveal cta-buttons" style={{
        display: 'flex', justifyContent: 'center',
        gap: 24, flexWrap: 'wrap', position: 'relative',
      }}>
        <a href="https://calendly.com/jayburgessjr/long-meet" target="_blank" rel="noreferrer" className="btn-primary">
          Book Your Strategy Call
        </a>
        <a href="#services" className="btn-secondary">
          View Services
        </a>
      </div>

      <div className="reveal" style={{
        marginTop: 80,
        display: 'flex', justifyContent: 'center', gap: 64,
        flexWrap: 'wrap',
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
  );
}
