import React from 'react';
import BrandLogo from './BrandLogo.jsx';

export default function Footer({ navigate, siteConfig }) {
  const go = (path) => () => navigate(path);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <BrandLogo size={28} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, letterSpacing: '0.08em' }}>
                ONTIC PRIOR
              </span>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0, maxWidth: 320 }}>
              A privacy-conscious personal AI assistant built for Android. Pay once for the Android edition with no
              recurring subscription. Windows and Linux editions are planned for future releases.
            </p>
          </div>

          <div>
            <h4>Product</h4>
            <div className="footer-links">
              <button type="button" onClick={go('/features')}>Features</button>
              <button type="button" onClick={go('/how-it-works')}>How It Works</button>
              <button type="button" onClick={go('/platforms')}>Platform Compatibility</button>
              <button type="button" onClick={go('/purchase')}>Buy Android — ₹399</button>
              <button type="button" onClick={go('/download')}>Download Center</button>
            </div>
          </div>

          <div>
            <h4>Resources</h4>
            <div className="footer-links">
              <button type="button" onClick={go('/about')}>About ONTIC PRIOR</button>
              <button type="button" onClick={go('/security')}>Security &amp; Privacy</button>
              <button type="button" onClick={go('/faq')}>FAQ</button>
              <button type="button" onClick={go('/support')}>Contact &amp; Support</button>
              <button type="button" onClick={go('/account')}>Account</button>
            </div>
          </div>

          <div>
            <h4>Legal</h4>
            <div className="footer-links">
              <button type="button" onClick={go('/terms')}>Terms &amp; Conditions</button>
              <button type="button" onClick={go('/privacy')}>Privacy Policy</button>
              <button type="button" onClick={go('/refund')}>Refund Policy</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig?.businessName || 'ONTIC PRIOR'} · {siteConfig?.businessLegalName || '[Your Registered Business Name]'}
          </span>
          <span>Support: {siteConfig?.supportEmail || 'support@onticprior.example'}</span>
        </div>
      </div>
    </footer>
  );
}
