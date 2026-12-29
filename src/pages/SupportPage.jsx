import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '../api.js';

export default function SupportPage({ siteConfig, account }) {
  const [name, setName] = useState(account?.user?.name || '');
  const [email, setEmail] = useState(account?.user?.email || '');
  const [category, setCategory] = useState('technical');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setTicketId('');
    setBusy(true);
    try {
      const res = await apiFetch('/api/support', {
        method: 'POST',
        body: JSON.stringify({ name, email, category, message }),
      });
      setTicketId(res.ticketId);
      setMessage('');
    } catch (err) {
      setError(err.message || 'Could not submit your request.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="section-header">
          <div className="eyebrow-pill">Help Desk</div>
          <h1>Contact &amp; <span className="gradient-text">Support</span></h1>
          <p>
            Need help with a purchase, APK download, Google login, or Android setup? Submit a support request below or
            reach out directly by email.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '22px 26px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="feature-icon-box"><Mail size={22} /></div>
          <div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>Configured Support Email</div>
            <div style={{ fontWeight: 600, fontSize: '1.02rem' }}>
              <a href={`mailto:${siteConfig?.supportEmail || 'onticprior@gmail.com'}`} style={{ color: 'var(--cyan-bright)' }}>
                {siteConfig?.supportEmail || 'onticprior@gmail.com'}
              </a>
            </div>
          </div>
        </div>

        <form className="glass-card" style={{ padding: '30px 28px' }} onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div className="form-field">
              <label htmlFor="sup-name">Your Name</label>
              <input
                id="sup-name"
                className="form-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="sup-email">Email Address</label>
              <input
                id="sup-email"
                className="form-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="sup-category">Issue Category</label>
            <select
              id="sup-category"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="purchase">Purchase / payment issue</option>
              <option value="download">Download issue</option>
              <option value="account">Account / login issue</option>
              <option value="technical">Technical support</option>
              <option value="privacy">Privacy / data inquiry</option>
              <option value="general">General question</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="sup-message">Message</label>
            <textarea
              id="sup-message"
              className="form-textarea"
              rows={5}
              required
              minLength={10}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your issue (include Order ID or Payment ID if asking about a purchase — never include API keys)."
            />
          </div>

          {error && <div className="notice-box notice-error" style={{ marginBottom: 16 }}>{error}</div>}
          {ticketId && (
            <div className="notice-box notice-ok" style={{ marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
              <CheckCircle2 size={18} />
              <span>Support request received. Reference ID: <strong>{ticketId}</strong></span>
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={busy}>
            <Send size={16} />
            {busy ? 'Sending…' : 'Submit Support Request'}
          </button>
        </form>
      </div>
    </section>
  );
}
