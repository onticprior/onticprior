import React from 'react';
import {
  ArrowRight,
  Mic,
  Cpu,
  ShieldCheck,
  Database,
  Smartphone,
  Rocket,
  Lock,
  Infinity as InfinityIcon,
  Settings2,
  Check,
  Globe,
  MessageSquare,
  UserPlus,
} from 'lucide-react';
import HeroVisual from '../components/HeroVisual.jsx';
import BrandLogo from '../components/BrandLogo.jsx';
import { FEATURES } from '../data/content.js';

const ICON_MAP = { Mic, Layers: Settings2, Brain: Cpu, Database, ShieldCheck, Globe };

export default function HomePage({ navigate, products, account, accountLoaded = true }) {
  const androidProduct = products.find((p) => p.id === 'android');
  const hasAndroid = account?.entitlements?.some((e) => e.productId === 'android' && e.status === 'active');

  return (
    <div className="fade-in">
      {/* ---- HERO ---- */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="eyebrow-pill">
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#38e8ff', boxShadow: '0 0 10px #38e8ff' }} />
                Your Personal AI Assistant
              </div>
              <h1 className="hero-title-small">Meet</h1>
              <div className="hero-title-main gradient-text">ONTIC PRIOR</div>
              <p className="hero-desc">
                An intelligent assistant designed to help you interact with your devices, manage everyday tasks and
                experience a more connected digital workflow.
              </p>
              <div className="hero-ctas">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate(hasAndroid ? '/download' : '/purchase')}
                >
                  {hasAndroid ? 'Open Download Center' : 'Get ONTIC PRIOR'}
                  <ArrowRight size={18} />
                </button>
                <button type="button" className="btn-ghost" onClick={() => navigate('/features')}>
                  Explore Features
                </button>
              </div>
              {accountLoaded && !account?.user && (
                <div className="hero-auth-row">
                  <button
                    type="button"
                    className="btn-register-hero"
                    onClick={() => navigate('/register')}
                  >
                    <UserPlus size={16} />
                    <span>Create Account</span>
                  </button>
                  <span className="hero-auth-hint">
                    Already have an account?{' '}
                    <button type="button" className="auth-inline-link" onClick={() => navigate('/login')}>
                      Login
                    </button>
                  </span>
                </div>
              )}
            </div>

            <HeroVisual />
          </div>

          {/* 4 Glass Feature Pills */}
          <div className="highlight-pills">
            <div className="highlight-pill">
              <Mic size={18} />
              <span>Voice Control</span>
            </div>
            <div className="highlight-pill">
              <Settings2 size={18} />
              <span>Device Automation</span>
            </div>
            <div className="highlight-pill">
              <Cpu size={18} />
              <span>BYOK AI Powered</span>
            </div>
            <div className="highlight-pill">
              <ShieldCheck size={18} />
              <span>Privacy First</span>
            </div>
          </div>

          {/* Honest Product Facts Strip (no invented user counts or fake certifications) */}
          <div className="stats-strip">
            <div className="stat-item">
              <div className="stat-icon"><Smartphone size={19} /></div>
              <div>
                <div className="stat-value">Android Live</div>
                <div className="stat-label">Universal APK ready</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><Rocket size={19} /></div>
              <div>
                <div className="stat-value">3 Platforms Planned</div>
                <div className="stat-label">Windows &amp; Linux coming soon</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><Lock size={19} /></div>
              <div>
                <div className="stat-value">Local SQLite</div>
                <div className="stat-label">Encrypted API keys on device</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><InfinityIcon size={19} /></div>
              <div>
                <div className="stat-value">One-time Purchase</div>
                <div className="stat-label">₹{androidProduct?.priceInr || 399} · No monthly fee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- FEATURES PREVIEW ---- */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Features of <span className="gradient-text">ONTIC PRIOR</span></h2>
            <p>
              Built directly around real Android voice control, local SQLite storage, bilingual understanding, and
              user-controlled privacy settings.
            </p>
          </div>

          <div className="features-grid-3">
            {FEATURES.map((f) => {
              const Icon = ICON_MAP[f.icon] || Cpu;
              return (
                <div key={f.id} className="glass-card feature-card">
                  <div className="feature-icon-box"><Icon size={24} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.summary}</p>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 30 }}>
            <button type="button" className="btn-ghost" onClick={() => navigate('/features')}>
              View Full Technical Breakdown &amp; Permissions <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ---- APP INTERFACE PREVIEW & ANDROID PURCHASE CARD ---- */}
      <section className="section">
        <div className="container">
          <div className="glass-card glass-card-highlight" style={{ padding: '42px 34px' }}>
            <div className="hero-grid" style={{ gap: 40 }}>
              <div>
                <div className="eyebrow-pill">Available Now · Universal APK</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', marginBottom: 14 }}>
                  ONTIC PRIOR for Android — <span className="gradient-text">₹{androidProduct?.priceInr || 399}</span>
                </h2>
                <p style={{ color: 'var(--text-dim)', lineHeight: 1.65, marginBottom: 20 }}>
                  Pay once for the standalone Android edition (`com.onticprior.app`) with no monthly subscription.
                  Connect your own AI provider API key (Google Gemini, Claude, OpenAI, Groq, OpenRouter, or a compatible
                  local server) directly on your device.
                </p>
                <ul className="pricing-features" style={{ marginTop: 0, marginBottom: 24 }}>
                  <li><Check size={16} /><span>Home, Chat (SQLite history), Models &amp; Settings tabs</span></li>
                  <li><Check size={16} /><span>"Wake up Ontic Prior" + continuous listening + floating bubble</span></li>
                  <li><Check size={16} /><span>Privacy &amp; App Protection toggles for Google Pay, PhonePe &amp; Paytm</span></li>
                  <li><Check size={16} /><span>Re-download future updates anytime from Download Center</span></li>
                </ul>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate(hasAndroid ? '/download' : '/purchase')}
                  >
                    {hasAndroid ? 'Download ONTIC PRIOR' : `Buy Android — ₹${androidProduct?.priceInr || 399}`}
                    <ArrowRight size={17} />
                  </button>
                  <button type="button" className="btn-ghost" onClick={() => navigate('/platforms')}>
                    Compare Platforms
                  </button>
                </div>
              </div>

              {/* Stylized honest preview of the real Android app UI */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="phone-mockup">
                  <div className="phone-screen">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em' }}>
                        <BrandLogo size={20} /> ONTIC PRIOR
                      </span>
                      <span style={{ fontSize: '0.7rem', color: '#9db2d3', padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(56,189,248,0.3)' }}>
                        Gemini
                      </span>
                    </div>

                    <div style={{ textAlign: 'center', margin: '18px 0' }}>
                      <div
                        style={{
                          width: 108,
                          height: 108,
                          margin: '0 auto 14px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, rgba(56,232,255,0.28), rgba(37,99,235,0.08) 60%, transparent 72%)',
                          border: '2px solid rgba(56,232,255,0.55)',
                          boxShadow: '0 0 28px rgba(34,211,238,0.32)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Mic size={34} color="#38e8ff" />
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>Ready</div>
                      <div style={{ color: '#9db2d3', fontSize: '0.72rem', marginTop: 4 }}>
                        Say &ldquo;Wake up Ontic Prior&rdquo;
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ background: '#181d29', borderRadius: 12, padding: '8px 10px', fontSize: '0.7rem', color: '#cbd5e1', display: 'flex', gap: 8, alignItems: 'center' }}>
                        <MessageSquare size={14} color="#38e8ff" />
                        <span>SQLite Chat &amp; Auto Memory</span>
                      </div>
                      <div style={{ background: '#181d29', borderRadius: 12, padding: '8px 10px', fontSize: '0.7rem', color: '#cbd5e1', display: 'flex', gap: 8, alignItems: 'center' }}>
                        <ShieldCheck size={14} color="#34d399" />
                        <span>Privacy &amp; App Protection Ready</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 10, fontSize: '0.62rem', color: '#94a3b8' }}>
                        <span style={{ color: '#38e8ff' }}>Home</span>
                        <span>Chat</span>
                        <span>Models</span>
                        <span>Settings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- TRUST & PRIVACY ---- */}
      <section className="section">
        <div className="container">
          <div className="glass-card" style={{ padding: '32px 28px', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: 680 }}>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>Transparent Security &amp; Privacy</h3>
              <p style={{ color: 'var(--text-dim)', margin: 0, lineHeight: 1.62, fontSize: '0.94rem' }}>
                Every purchase is verified server-side via Razorpay, APK downloads require a valid authenticated
                entitlement and short-lived token, and inside the Android app your AI provider API keys stay encrypted
                on your device. ONTIC PRIOR does not claim to replace OS security or run entirely offline when cloud AI
                models are selected.
              </p>
            </div>
            <button type="button" className="btn-ghost" onClick={() => navigate('/security')}>
              Read Security &amp; Privacy <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
