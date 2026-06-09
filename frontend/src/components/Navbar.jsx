import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/',                label: 'Home',         icon: '🏠' },
  { path: '/advisor',         label: 'Advisor',      icon: '🤖' },
  { path: '/skin-scan',       label: 'Skin Scan',    icon: '✨' },
  { path: '/product-truth',   label: 'Products',     icon: '🔍' },
  { path: '/beauty-profile',  label: 'Beauty',       icon: '💅' },
  { path: '/wellbeing',       label: 'Wellbeing',    icon: '💚' },
  { path: '/spa',             label: 'Spa',          icon: '🧖' },
  { path: '/selam',           label: 'Selam',        icon: '🤱' },
  { path: '/cycle',           label: 'Cycle',        icon: '🌙' },
  { path: '/agriculture',     label: 'Agriculture',  icon: '🌾' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: 'var(--nav-height)',
        background: 'rgba(10, 10, 20, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex', alignItems: 'center',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.6rem' }}>🌿</span>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              fontWeight: 700,
              background: 'var(--grad-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Hakim</span>
          </Link>

          {/* Desktop Links */}
          <div className="hide-mobile" style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            {navLinks.slice(1).map(({ path, label, icon }) => (
              <Link
                key={path}
                to={path}
                style={{
                  textDecoration: 'none',
                  padding: '0.4rem 0.75rem',
                  borderRadius: '99px',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: pathname === path ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  background: pathname === path ? 'rgba(192,132,252,0.12)' : 'transparent',
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', gap: '0.3rem',
                }}
              >
                {icon} {label}
              </Link>
            ))}
          </div>

          {/* Hamburger */}
          <button
            id="nav-hamburger"
            onClick={() => setOpen(!open)}
            style={{
              display: 'none', background: 'none', border: 'none',
              color: 'var(--color-text)', fontSize: '1.5rem', cursor: 'pointer',
            }}
            className="show-mobile"
            aria-label="Toggle menu"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div style={{
          position: 'fixed', top: 'var(--nav-height)', left: 0, right: 0, bottom: 0,
          background: 'rgba(10,10,20,0.97)', zIndex: 999,
          display: 'flex', flexDirection: 'column', padding: '2rem 1.5rem', gap: '0.75rem',
          backdropFilter: 'blur(20px)',
        }}>
          {navLinks.map(({ path, label, icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              style={{
                textDecoration: 'none',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '1rem',
                fontWeight: 500,
                color: pathname === path ? 'var(--color-primary)' : 'var(--color-text)',
                background: pathname === path ? 'rgba(192,132,252,0.12)' : 'rgba(255,255,255,0.03)',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>{icon}</span> {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
