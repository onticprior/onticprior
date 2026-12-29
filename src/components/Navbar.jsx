import React, { useState } from 'react';
import { Home, Cpu, ShoppingBag, HelpCircle, User, Menu, X, Download } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';

const DESKTOP_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/features', label: 'Features' },
  { path: '/how-it-works', label: 'How It Works' },
  { path: '/platforms', label: 'Platforms' },
  { path: '/about', label: 'About' },
  { path: '/support', label: 'Support' },
];

export default function Navbar({ route, navigate, account, accountLoaded = true }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const user = account?.user;
  const hasAndroid = account?.entitlements?.some((e) => e.productId === 'android' && e.status === 'active');

  const go = (p) => {
    setDrawerOpen(false);
    navigate(p);
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <button type="button" className="brand-btn" onClick={() => go('/')} aria-label="ONTIC PRIOR Home">
            <BrandLogo size={32} />
            <span>ONTIC PRIOR</span>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            {DESKTOP_LINKS.map((item) => (
              <button
                key={item.path}
                type="button"
                className={`nav-link ${route === item.path ? 'active' : ''}`}
                onClick={() => go(item.path)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            {!accountLoaded ? (
              <span style={{ color: 'var(--text-dim)', fontSize: '0.84rem', padding: '0 8px' }}>…</span>
            ) : user ? (
              <>
                <button
                  type="button"
                  className="btn-primary btn-nav"
                  onClick={() => go('/download')}
                >
                  Download Center
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '8px 14px', fontSize: '0.86rem' }}
                  onClick={() => go('/account')}
                >
                  <User size={16} />
                  {user.name?.split(' ')[0] || 'Account'}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-ghost btn-nav btn-nav-register"
                  onClick={() => go('/register')}
                >
                  <span className="nav-label-desktop">Create Account</span>
                  <span className="nav-label-mobile">Register</span>
                </button>
                <button type="button" className="btn-primary btn-nav btn-nav-login" onClick={() => go('/login')}>
                  Login
                </button>
              </>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer fade-in">
          {[
            ...DESKTOP_LINKS,
            { path: '/security', label: 'Security & Privacy' },
            { path: '/faq', label: 'FAQ' },
            { path: '/purchase', label: 'Purchase Android (₹399)' },
            { path: '/download', label: 'Download Center' },
            ...(user
              ? [{ path: '/account', label: `My Account (${user.name?.split(' ')[0] || 'Profile'})` }]
              : accountLoaded
                ? [
                    { path: '/login', label: 'Login' },
                    { path: '/register', label: 'Create New Account' },
                  ]
                : []),
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              className={route === item.path ? 'active' : ''}
              onClick={() => go(item.path)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Mobile bottom tab bar matching the Android viewport preview in the design reference */}
      <nav className="mobile-bottom-bar" aria-label="Mobile quick navigation">
        {[
          { path: '/', label: 'Home', Icon: Home },
          { path: '/features', label: 'Features', Icon: Cpu },
          user && hasAndroid
            ? { path: '/download', label: 'Download', Icon: Download }
            : { path: '/purchase', label: 'Buy', Icon: ShoppingBag },
          { path: '/support', label: 'Support', Icon: HelpCircle },
          {
            path: user || !accountLoaded ? '/account' : '/login',
            label: user ? 'Account' : 'Login',
            Icon: User,
          },
        ].map(({ path, label, Icon }) => {
          const active =
            route === path ||
            (path === '/purchase' && route === '/platforms') ||
            (path === '/account' && route === '/download' && !hasAndroid);
          return (
            <button
              key={path}
              type="button"
              className={`mobile-tab ${active ? 'active' : ''}`}
              onClick={() => go(path)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
