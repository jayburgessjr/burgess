import React from 'react';

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', padding: '140px 60px 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse 60% 50% at 70% 50%, rgba(201,168,76,0.04) 0%, transparent 70%),
          radial-gradient(ellipse 40% 60% at 20% 80%, rgba(201,168,76,0.03) 0%, transparent 60%)
        `,
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
        maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
      }} />

      {/* Content */}
      <div style={{ position: 'relative', maxWidth: 900 }}>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 11,
          letterSpacing: '0.3em', textTransform: 'uppercase',
          color: '#c9a84c', marginBottom: 32,
          opacity: 0, animation: 'fadeUp 0.8s ease 0.2s forwards',
        }}>
          Strategic Advisory · AI & Data Intelligence
        </div>

        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif', fontWeight: 300,
          fontSize: 'clamp(52px, 7vw, 96px)', lineHeight: 1.05,
          letterSpacing: '-0.02em',
          opacity: 0, animation: 'fadeUp 0.8s ease 0.4s forwards',
        }}>
          Every business deserves<br />
          <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>intelligence.</em><br />
          Not just the big ones.
        </h1>

        <p style={{
          fontSize: 'clamp(18px, 2vw, 22px)', color: '#888888',
          maxWidth: 560, marginTop: 32, fontWeight: 300,
          opacity: 0, animation: 'fadeUp 0.8s ease 0.6s forwards',
        }}>
          I help business owners at every scale see clearly, decide confidently,
          and profit intelligently — using data, AI, and strategy previously
          reserved for Fortune 500 companies.
        </p>

        <div className="hero-buttons" style={{
          display: 'flex', alignItems: 'center', gap: 40, marginTop: 56,
          flexWrap: 'wrap',
          opacity: 0, animation: 'fadeUp 0.8s ease 0.8s forwards',
        }}>
          <a href="https://calendly.com/jayburgessjr/long-meet" target="_blank" rel="noreferrer" className="btn-primary">Book a Strategy Call</a>
          <a href="#services" className="btn-secondary">View Services</a>
        </div>

        <div className="hero-stats" style={{
          display: 'flex', gap: 48, marginTop: 64, flexWrap: 'wrap',
          opacity: 0, animation: 'fadeUp 0.8s ease 1.0s forwards',
        }}>
          {[
            { num: '$50M+', label: 'verified results' },
            { num: '15+',   label: 'years experience' },
            { num: '86%',   label: 'faster decisions' },
          ].map(s => (
            <div key={s.num}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: 32,
                fontWeight: 300, color: '#f0ede8', lineHeight: 1,
              }}>{s.num}</div>
              <div style={{
                fontFamily: 'DM Mono, monospace', fontSize: 10,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#444', marginTop: 6,
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 48, left: 60,
        display: 'flex', alignItems: 'center', gap: 16,
        fontFamily: 'DM Mono, monospace', fontSize: 10,
        letterSpacing: '0.2em', textTransform: 'uppercase', color: '#444',
        opacity: 0, animation: 'fadeUp 0.8s ease 1.2s forwards',
      }}>
        <div style={{
          width: 40, height: 1, background: '#444',
          animation: 'expandLine 1.5s ease 1.5s forwards',
          transformOrigin: 'left', transform: 'scaleX(0)',
        }} />
        Scroll to explore
      </div>
    </section>
  );
}
