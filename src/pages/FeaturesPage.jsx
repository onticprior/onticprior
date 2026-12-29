import React from 'react';
import { Mic, Settings2, Cpu, Database, ShieldCheck, Globe, ArrowRight } from 'lucide-react';
import { FEATURES } from '../data/content.js';

const ICON_MAP = { Mic, Layers: Settings2, Brain: Cpu, Database, ShieldCheck, Globe };

export default function FeaturesPage({ navigate }) {
  return (
    <section className="section fade-in">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow-pill">Real Android Capabilities</div>
          <h1>Features of <span className="gradient-text">ONTIC PRIOR</span></h1>
          <p>
            Every item below reflects functionality implemented in the ONTIC PRIOR Android source code (`com.onticprior.app`),
            including its real internet requirements, permissions, and honest limitations.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {FEATURES.map((f) => {
            const Icon = ICON_MAP[f.icon] || Cpu;
            return (
              <article key={f.id} className="glass-card" style={{ padding: '28px 26px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div className="feature-icon-box"><Icon size={24} /></div>
                  <div>
                    <h2 style={{ fontSize: '1.35rem' }}>{f.title}</h2>
                    <p style={{ color: 'var(--text-dim)', margin: '2px 0 0', fontSize: '0.94rem' }}>{f.summary}</p>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 16,
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                  }}
                >
                  <div>
                    <strong style={{ color: '#bae6fd', display: 'block', marginBottom: 4 }}>What it does</strong>
                    <span style={{ color: 'var(--text-dim)' }}>{f.whatItDoes}</span>
                  </div>
                  <div>
                    <strong style={{ color: '#bae6fd', display: 'block', marginBottom: 4 }}>How you benefit</strong>
                    <span style={{ color: 'var(--text-dim)' }}>{f.benefit}</span>
                  </div>
                  <div>
                    <strong style={{ color: '#bae6fd', display: 'block', marginBottom: 4 }}>How it works</strong>
                    <span style={{ color: 'var(--text-dim)' }}>{f.howItWorks}</span>
                  </div>
                  <div>
                    <strong style={{ color: '#bae6fd', display: 'block', marginBottom: 4 }}>Internet requirement</strong>
                    <span style={{ color: 'var(--text-dim)' }}>{f.internet}</span>
                  </div>
                  <div>
                    <strong style={{ color: '#bae6fd', display: 'block', marginBottom: 4 }}>Permissions required</strong>
                    <span style={{ color: 'var(--text-dim)' }}>{f.permissions}</span>
                  </div>
                  <div>
                    <strong style={{ color: '#fde68a', display: 'block', marginBottom: 4 }}>Actual limitations</strong>
                    <span style={{ color: 'var(--text-dim)' }}>{f.limitations}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button type="button" className="btn-primary" onClick={() => navigate('/purchase')}>
            Get ONTIC PRIOR for Android — ₹399 <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
