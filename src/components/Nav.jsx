import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const CALENDLY = 'https://calendly.com/jayburgessjr/long-meet';

// Links with routes for standalone pages, hash links for home scroll sections
const NAV_LINKS = [
  { label: 'About',    href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Fit',      href: '/#fit' },
  { label: 'Results',  href: '/#results' },
  { label: 'Pricing',  href: '/pricing' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isHome = pathname === '/';

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: scrolled ? '20px 60px' : '28px 60px',
    transition: 'background 0.4s, padding 0.4s',
    ...(scrolled
      ? { background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #2a2a2a' }
      : { background: 'linear-gradient(to bottom, rgba(8,8,8,0.95), transparent)' }
    ),
  };

  const linkStyle = {
    fontFamily: 'DM Mono, monospace', fontSize: 11,
    letterSpacing: '0.15em', textTransform: 'uppercase',
    color: '#888', transition: 'color 0.3s', cursor: 'none',
  };

  function NavLink({ link }) {
    // On home page, use hash anchors for home-scroll links
    const useHash = isHome && link.href.startsWith('/#');
    const dest = useHash ? link.href.replace('/', '') : link.href;

    if (useHash) {
      return (
        <a href={dest} style={linkStyle}
          onMouseEnter={e => e.target.style.color = '#c9a84c'}
          onMouseLeave={e => e.target.style.color = '#888'}>
          {link.label}
        </a>
      );
    }
    return (
      <Link to={dest} style={linkStyle}
        onMouseEnter={e => e.target.style.color = '#c9a84c'}
        onMouseLeave={e => e.target.style.color = '#888'}>
        {link.label}
      </Link>
    );
  }

  return (
    <>
      <nav style={navStyle}>
        <Link to="/" style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: 15, letterSpacing: '0.25em', textTransform: 'uppercase',
          color: '#f0ede8', position: 'relative', zIndex: 1001,
        }}>
          Burgess<span style={{ color: '#c9a84c' }}>.</span>Associates
        </Link>

        {/* Desktop links */}
        <ul className="nav-links-desktop" style={{ display: 'flex', gap: 48, listStyle: 'none' }}>
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <NavLink link={l} />
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a href={CALENDLY} target="_blank" rel="noreferrer"
          className="nav-cta-desktop"
          style={{
            fontFamily: 'DM Mono, monospace', fontSize: 11,
            letterSpacing: '0.15em', textTransform: 'uppercase',
            color: '#080808', background: '#c9a84c',
            padding: '10px 24px', transition: 'background 0.3s', cursor: 'none',
          }}
          onMouseEnter={e => e.target.style.background = '#e8c96a'}
          onMouseLeave={e => e.target.style.background = '#c9a84c'}>
          Book a Call
        </a>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '8px', flexDirection: 'column', gap: 5,
            position: 'relative', zIndex: 1001,
          }}
        >
          <span style={{
            display: 'block', width: 24, height: 1.5,
            background: menuOpen ? '#c9a84c' : '#f0ede8',
            transition: 'transform 0.3s, background 0.3s',
            transform: menuOpen ? 'rotate(45deg) translate(4.5px, 5px)' : 'none',
          }} />
          <span style={{
            display: 'block', width: 24, height: 1.5, background: '#f0ede8',
            transition: 'opacity 0.3s',
            opacity: menuOpen ? 0 : 1,
          }} />
          <span style={{
            display: 'block', width: 24, height: 1.5,
            background: menuOpen ? '#c9a84c' : '#f0ede8',
            transition: 'transform 0.3s, background 0.3s',
            transform: menuOpen ? 'rotate(-45deg) translate(4.5px, -5px)' : 'none',
          }} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(8,8,8,0.98)',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', gap: 40,
        }}>
          {NAV_LINKS.map(l => {
            const useHash = isHome && l.href.startsWith('/#');
            const dest = useHash ? l.href.replace('/', '') : l.href;
            const mobileStyle = {
              fontFamily: 'Cormorant Garamond, serif', fontSize: 36,
              fontWeight: 300, color: '#f0ede8', letterSpacing: '0.03em',
              transition: 'color 0.2s',
            };
            if (useHash) {
              return (
                <a key={l.label} href={dest} style={mobileStyle}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={e => e.target.style.color = '#c9a84c'}
                  onMouseLeave={e => e.target.style.color = '#f0ede8'}>
                  {l.label}
                </a>
              );
            }
            return (
              <Link key={l.label} to={dest} style={mobileStyle}
                onClick={() => setMenuOpen(false)}
                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                onMouseLeave={e => e.target.style.color = '#f0ede8'}>
                {l.label}
              </Link>
            );
          })}
          <a
            href={CALENDLY} target="_blank" rel="noreferrer"
            className="btn-primary"
            style={{ marginTop: 16 }}
            onClick={() => setMenuOpen(false)}
          >
            Book a Call
          </a>
        </div>
      )}
    </>
  );
}
