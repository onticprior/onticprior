import React from 'react';
import { Lock, Zap, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import OrbitalSphere from './OrbitalSphere.jsx';

export function GoogleGIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
      <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z" />
      <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

/** Shared split-screen auth layout matching the original ONTIC PRIOR Login page design. */
export default function AuthLayout({ children, subtitle = 'AI Assistant for Your Digital Life. Sign in securely to purchase and access your downloads across devices.' }) {
  return (
    <section className="container fade-in">
      <div className="auth-split">
        <div className="auth-left">
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <OrbitalSphere size={290} />
            <div style={{ position: 'absolute', pointerEvents: 'none' }}>
              <BrandLogo size={54} />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', letterSpacing: '0.08em' }}>ONTIC PRIOR</h2>
          <p style={{ color: 'var(--text-dim)', margin: 0, maxWidth: 320 }}>{subtitle}</p>
        </div>

        <div className="glass-card glass-card-highlight auth-card">
          {children}
          <div
            style={{
              marginTop: 26,
              paddingTop: 18,
              borderTop: '1px solid rgba(148,197,255,0.14)',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 8,
              flexWrap: 'wrap',
              fontSize: '0.76rem',
              color: 'var(--text-dim)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Lock size={13} color="#38e8ff" /> Secure Login</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Zap size={13} color="#38e8ff" /> Encrypted Sessions</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><ShieldCheck size={13} color="#38e8ff" /> Your Data, Your Control</span>
          </div>
        </div>
      </div>
    </section>
  );
}
