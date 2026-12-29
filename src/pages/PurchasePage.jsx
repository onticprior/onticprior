import React, { useState } from 'react';
import { Smartphone, Check, ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { apiFetch, loadRazorpayScript } from '../api.js';

export default function PurchasePage({ products, account, accountLoaded = true, siteConfig, navigate, onAccountUpdated }) {
  const android = products.find((p) => p.id === 'android');
  const alreadyOwned = account?.entitlements?.some((e) => e.productId === 'android' && e.status === 'active');
  const user = account?.user;

  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleBuy = async () => {
    setErrorMsg('');
    setStatusMsg('');
    if (!user) {
      navigate('/login?returnTo=/purchase');
      return;
    }
    setBusy(true);
    try {
      const okScript = await loadRazorpayScript();
      if (!okScript || !window.Razorpay) {
        throw new Error('Could not load Razorpay Checkout script. Check your internet connection.');
      }
      const order = await apiFetch('/api/orders/create', {
        method: 'POST',
        body: JSON.stringify({ productId: 'android', idempotencyKey: `android_${user.id}_${Date.now()}` }),
      });

      const options = {
        key: order.keyId,
        amount: order.amountPaise,
        currency: order.currency,
        name: 'ONTIC PRIOR',
        description: `${order.product.name} — One-time purchase`,
        order_id: order.providerOrderId,
        prefill: {
          name: order.prefill.name || '',
          email: order.prefill.email || '',
        },
        theme: { color: '#0ea5e9' },
        handler: async (response) => {
          setStatusMsg('Verifying payment securely with the server…');
          try {
            const verified = await apiFetch('/api/orders/verify', {
              method: 'POST',
              body: JSON.stringify(response),
            });
            if (verified?.account) onAccountUpdated(verified.account);
            setStatusMsg('Payment verified! ONTIC PRIOR for Android is now unlocked on your account.');
            setBusy(false);
          } catch (verErr) {
            setErrorMsg(`Server verification failed: ${verErr.message}`);
            setStatusMsg('');
            setBusy(false);
          }
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setStatusMsg('Checkout closed before payment completion. No purchase was unlocked.');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setBusy(false);
        setStatusMsg('');
        setErrorMsg(resp?.error?.description || 'Payment failed or was cancelled. You were not granted access.');
      });
      rzp.open();
    } catch (err) {
      setBusy(false);
      setErrorMsg(err.message || 'Could not start checkout.');
    }
  };

  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="section-header">
          <div className="eyebrow-pill">One-Time Purchase · No Monthly Subscription</div>
          <h1>Buy <span className="gradient-text">ONTIC PRIOR</span> for Android</h1>
          <p>
            A single ₹{android?.priceInr || 399} payment unlocks permanent Download Center access to the universal
            Android APK and future Android updates under your Google account.
          </p>
        </div>

        <div className="glass-card glass-card-highlight" style={{ padding: '34px 30px' }}>
          <div className="dl-row" style={{ marginBottom: 22 }}>
            <div className="dl-meta">
              <div className="dl-app-icon"><Smartphone size={28} /></div>
              <div>
                <h2 style={{ fontSize: '1.4rem' }}>{android?.name || 'ONTIC PRIOR for Android'}</h2>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                  Universal APK · Android 8.0+ · One-time purchase
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2.4rem', fontWeight: 700 }}>
                ₹{android?.priceInr || 399}
              </div>
              <div style={{ color: '#bae6fd', fontSize: '0.78rem' }}>One-time · No renewal</div>
            </div>
          </div>

          <ul className="pricing-features" style={{ marginTop: 12 }}>
            {(android?.features || []).map((f) => (
              <li key={f}><Check size={16} /><span>{f}</span></li>
            ))}
          </ul>

          <div className="notice-box notice-info" style={{ marginBottom: 20 }}>
            <strong>Supported Payment Methods (via Razorpay):</strong> UPI, Google Pay, PhonePe, and cards where enabled
            on the merchant Razorpay account. Payment mode:{' '}
            <strong>{siteConfig?.paymentMode === 'live' ? 'Live' : siteConfig?.paymentMode === 'test' ? 'Test Mode' : 'Credentials Pending'}</strong>.
            Access is granted strictly after server-side signature and payment status verification.
          </div>

          {errorMsg && <div className="notice-box notice-error" style={{ marginBottom: 16 }}>{errorMsg}</div>}
          {statusMsg && (
            <div className={`notice-box ${statusMsg.includes('verified!') ? 'notice-ok' : 'notice-info'}`} style={{ marginBottom: 16 }}>
              {statusMsg}
            </div>
          )}

          {alreadyOwned ? (
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="status-badge badge-purchased">Purchased</span>
              <button type="button" className="btn-primary" onClick={() => navigate('/download')}>
                Go to Download Center <ArrowRight size={17} />
              </button>
            </div>
          ) : !accountLoaded ? (
            <button type="button" className="btn-primary" style={{ width: '100%' }} disabled>
              Checking your session…
            </button>
          ) : !user ? (
            <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('/login?returnTo=/purchase')}>
              <Lock size={17} />
              Sign in with Google to Purchase — ₹{android?.priceInr || 399}
            </button>
          ) : (
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              disabled={busy || !siteConfig?.paymentConfigured}
              onClick={handleBuy}
            >
              {busy ? 'Opening Razorpay Checkout…' : `Buy Android — ₹${android?.priceInr || 399}`}
              <ArrowRight size={17} />
            </button>
          )}

          {user && !siteConfig?.paymentConfigured && (
            <div className="notice-box notice-warn" style={{ marginTop: 14 }}>
              Online payment checkout is not configured on the backend server yet. Add your Razorpay API credentials
              in the backend environment configuration to enable checkout.
            </div>
          )}

          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginTop: 22, color: 'var(--text-dim)', fontSize: '0.82rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={15} color="#34d399" /> Server-verified entitlement
            </span>
            <span>No monthly subscription · No fake unlock · Re-download anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
