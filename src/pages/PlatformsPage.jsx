import React from 'react';
import { Smartphone, Monitor, Terminal, Check, Bell, ArrowRight } from 'lucide-react';

const PLATFORM_ICON = {
  android: Smartphone,
  windows: Monitor,
  linux: Terminal,
};

export default function PlatformsPage({ products, navigate, account }) {
  const hasAndroid = account?.entitlements?.some((e) => e.productId === 'android' && e.status === 'active');

  return (
    <section className="section fade-in">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow-pill">Simple One-Time Pricing</div>
          <h1>Choose Your <span className="gradient-text">Platform</span></h1>
          <p>
            Get ONTIC PRIOR for your device. Pay once, use it without any monthly subscription fees. Only Android is
            currently available for purchase.
          </p>
        </div>

        <div className="pricing-grid">
          {products.map((p) => {
            const Icon = PLATFORM_ICON[p.id] || Smartphone;
            const available = p.purchasable && p.id === 'android';
            const purchased = available && hasAndroid;
            return (
              <div key={p.id} className={`glass-card pricing-card ${available ? 'glass-card-highlight' : ''}`}>
                {available && <span className="status-badge badge-available">Available Now</span>}
                <div className="pricing-icon"><Icon size={28} /></div>
                <h2 style={{ fontSize: '1.35rem' }}>{p.platform}</h2>
                <div className="price-amount">₹{p.priceInr}</div>
                <div>
                  <span className="price-sub">{available ? 'One-time purchase' : 'Coming Soon'}</span>
                </div>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: 1.55, margin: 0 }}>
                  {p.description}
                </p>

                <ul className="pricing-features">
                  {(p.features || []).map((feat) => (
                    <li key={feat}>
                      <Check size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {purchased ? (
                  <button type="button" className="btn-primary" onClick={() => navigate('/download')}>
                    Download APK <ArrowRight size={16} />
                  </button>
                ) : available ? (
                  <button type="button" className="btn-primary" onClick={() => navigate('/purchase')}>
                    Buy Android — ₹{p.priceInr}
                  </button>
                ) : (
                  <button type="button" className="btn-ghost" disabled>
                    <Bell size={15} />
                    Coming Soon
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="notice-box notice-info" style={{ marginTop: 28, maxWidth: 820, marginInline: 'auto' }}>
          Pricing is served live from the ONTIC PRIOR backend configuration so future platform launches can be updated
          cleanly without rebuilding the website. Windows and Linux builds cannot be purchased or downloaded yet.
        </div>
      </div>
    </section>
  );
}
