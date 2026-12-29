import React from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/content.js';

export default function HowItWorksPage({ navigate }) {
  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 920 }}>
        <div className="section-header">
          <div className="eyebrow-pill">Step-by-Step Guide</div>
          <h1>How <span className="gradient-text">ONTIC PRIOR</span> Works</h1>
          <p>From discovering the app on the official website to installing the verified universal APK on your Android phone.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div key={step.title} className="glass-card step-item">
              <div className="step-num">{idx + 1}</div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{step.title}</h3>
                <p style={{ color: 'var(--text-dim)', margin: 0, lineHeight: 1.6, fontSize: '0.94rem' }}>{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card" style={{ padding: '26px 26px', marginTop: 32 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
            <ShieldAlert size={22} color="#fbbf24" />
            <h2 style={{ fontSize: '1.25rem' }}>Installing APKs Outside Google Play (Honest Guide)</h2>
          </div>
          <p style={{ color: 'var(--text-dim)', lineHeight: 1.65, fontSize: '0.93rem' }}>
            Because ONTIC PRIOR is distributed directly from this website as a universal APK rather than through Google
            Play, Android protects you with standard user-approval prompts:
          </p>
          <ul style={{ color: 'var(--text-dim)', lineHeight: 1.7, fontSize: '0.93rem', paddingLeft: 20 }}>
            <li>Tap the downloaded <strong style={{ color: 'var(--text-main)' }}>ONTIC-PRIOR-v1.0.0-universal.apk</strong> in your browser notifications or Files app.</li>
            <li>If prompted, allow your browser or file manager to <em>Install unknown apps</em>, then confirm <em>Install</em>.</li>
            <li>Google Play Protect may scan or warn about direct APK installs — ONTIC PRIOR does not attempt to bypass Play Protect or Android security dialogs.</li>
            <li>If you later enable Accessibility Service on Android 13+, Android may show &ldquo;Restricted setting&rdquo;; open <em>App info → ⋮ → Allow restricted settings</em> manually before enabling it.</li>
          </ul>
          <div style={{ marginTop: 18 }}>
            <button type="button" className="btn-primary" onClick={() => navigate('/purchase')}>
              Continue to Purchase <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
