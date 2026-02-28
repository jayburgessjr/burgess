import React from 'react';
import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  { label: 'About',    href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing',  href: '/pricing' },
  { label: 'Contact',  href: '/#contact' },
];

const linkStyle = {
  fontFamily: 'DM Mono, monospace', fontSize: 10,
  letterSpacing: '0.15em', textTransform: 'uppercase',
  color: '#444', transition: 'color 0.3s',
};

export default function Footer() {
  return (
    <footer style={{
      background: '#080808', padding: '60px',
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', flexWrap: 'wrap', gap: 32,
      borderTop: '1px solid #2a2a2a',
    }}>
      <div>
        <Link to="/" style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: 14, letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#f0ede8', display: 'inline-block',
        }}>
          Burgess<span style={{ color: '#c9a84c' }}>.</span>Associates
        </Link>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 10,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#444', marginTop: 8,
        }}>Strategic Advisory · Los Angeles, CA</div>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 10,
          letterSpacing: '0.15em', color: '#333', marginTop: 8,
        }}>
          Powered by{' '}
          <span style={{ color: '#c9a84c' }}>Revuity Systems</span>
        </div>
      </div>

      <ul style={{ display: 'flex', gap: 40, listStyle: 'none', flexWrap: 'wrap' }}>
        {FOOTER_LINKS.map(l => (
          <li key={l.label}>
            {l.href.startsWith('/#') ? (
              <a href={l.href.replace('/', '')} style={linkStyle}
                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                onMouseLeave={e => e.target.style.color = '#444'}>
                {l.label}
              </a>
            ) : (
              <Link to={l.href} style={linkStyle}
                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                onMouseLeave={e => e.target.style.color = '#444'}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <div style={{
        fontFamily: 'DM Mono, monospace', fontSize: 10,
        color: '#333', letterSpacing: '0.1em',
      }}>
        © 2026 Burgess Associates LLC
      </div>
    </footer>
  );
}
