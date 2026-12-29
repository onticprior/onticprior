import React from 'react';
import { ShieldCheck, Cpu, HeartHandshake, Compass } from 'lucide-react';

export default function AboutPage() {
  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 920 }}>
        <div className="section-header">
          <div className="eyebrow-pill">About the Product</div>
          <h1>About <span className="gradient-text">ONTIC PRIOR</span></h1>
          <p>
            A practical, user-controlled personal AI assistant built for everyday Android workflows, bilingual speech,
            and transparent local data handling.
          </p>
        </div>

        <div className="glass-card prose-card">
          <h2>What ONTIC PRIOR Is</h2>
          <p>
            ONTIC PRIOR is an Android assistant application combining voice activation (&ldquo;Wake up Ontic
            Prior&rdquo;), a persistent floating bubble, user-requested device actions, a local SQLite chat and memory
            database, and bring-your-own-key access to modern AI models — sold as a single one-time purchase with no
            recurring platform subscription.
          </p>

          <h2>Why It Was Developed</h2>
          <p>
            Most voice assistants lock users into one cloud ecosystem, force recurring fees, or hide how screen data and
            memories are stored. ONTIC PRIOR was built to put everyday voice interaction, model choice, conversation
            history, and permission boundaries directly under the user&apos;s control.
          </p>

          <h2>Design Philosophy &amp; User Control</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, margin: '18px 0' }}>
            {[
              { Icon: ShieldCheck, t: 'Honest Privacy', d: 'Sensitive-app pause controls sit visibly at the top of Settings, and Android security limits are explained plainly.' },
              { Icon: Cpu, t: 'Bring Your Own AI', d: 'Configure Gemini, Claude, OpenAI, Groq, OpenRouter, or compatible local servers without platform lock-in.' },
              { Icon: HeartHandshake, t: 'One-Time Ownership', d: 'Pay once for the Android edition (₹399) and keep re-download access to future Android updates.' },
              { Icon: Compass, t: 'Focused Roadmap', d: 'Android first today; Windows and Linux editions are planned separately when ready.' },
            ].map(({ Icon, t, d }) => (
              <div key={t} style={{ padding: 16, borderRadius: 14, background: 'rgba(12, 28, 66, 0.55)', border: '1px solid var(--border-subtle)' }}>
                <Icon size={20} color="#38e8ff" style={{ marginBottom: 8 }} />
                <div style={{ color: 'var(--text-main)', fontWeight: 600, marginBottom: 4 }}>{t}</div>
                <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>{d}</div>
              </div>
            ))}
          </div>

          <h2>Platform Roadmap</h2>
          <ul>
            <li><strong>Android (Available Now — ₹399 one-time):</strong> Universal APK supporting Android 8.0+ with voice, Chat tab, SQLite memory, Hindi/English/Hinglish support, and Privacy &amp; App Protection controls.</li>
            <li><strong>Windows (Coming Soon — planned ₹699):</strong> Desktop companion planned for a future release. Not available for purchase yet.</li>
            <li><strong>Linux (Coming Soon — planned ₹699):</strong> Native desktop build planned for a future release. Not available for purchase yet.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
