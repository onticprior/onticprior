import React, { useEffect, useState } from 'react';
import { Download, Smartphone, CheckCircle2, Lock, RefreshCw, ShieldAlert } from 'lucide-react';
import { apiFetch, formatBytes, formatDate } from '../api.js';

export default function DownloadCenterPage({ account, accountLoaded = true, navigate, onRefreshAccount }) {
  const user = account?.user;
  const hasAndroid = account?.entitlements?.some((e) => e.productId === 'android' && e.status === 'active');

  const [release, setRelease] = useState(null);
  const [history, setHistory] = useState([]);
  const [downloading, setDownloading] = useState(false);
  const [dlError, setDlError] = useState('');
  const [dlSuccess, setDlSuccess] = useState('');

  useEffect(() => {
    apiFetch('/api/releases/latest?productId=android')
      .then((d) => {
        setRelease(d.latest);
        setHistory(d.history || []);
      })
      .catch(() => {});
  }, []);

  const handleDownload = async () => {
    setDlError('');
    setDlSuccess('');
    setDownloading(true);
    try {
      const res = await apiFetch('/api/downloads/authorize', {
        method: 'POST',
        body: JSON.stringify({ productId: 'android' }),
      });
      // Trigger direct browser download via the short-lived authorized backend stream.
      const a = document.createElement('a');
      a.href = res.downloadUrl;
      a.download = `ONTIC-PRIOR-v${res.release?.versionName || '1.0.0'}-universal.apk`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setDlSuccess('Download started using a short-lived authorized link (valid for 5 minutes).');
      onRefreshAccount?.();
    } catch (err) {
      setDlError(err.message || 'Could not authorize download.');
    } finally {
      setDownloading(false);
    }
  };

  if (!accountLoaded) {
    return (
      <section className="section fade-in">
        <div className="container" style={{ maxWidth: 620, textAlign: 'center', color: 'var(--text-dim)' }}>
          Verifying your session…
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="section fade-in">
        <div className="container" style={{ maxWidth: 620, textAlign: 'center' }}>
          <div className="glass-card glass-card-highlight" style={{ padding: '42px 28px' }}>
            <Lock size={38} color="#38e8ff" style={{ marginBottom: 14 }} />
            <h1 style={{ fontSize: '2rem', marginBottom: 10 }}>Download Center</h1>
            <p style={{ color: 'var(--text-dim)', marginBottom: 24 }}>
              Sign in to verify your purchase entitlement and download the verified universal APK.
            </p>
            <button type="button" className="btn-primary" onClick={() => navigate('/login?returnTo=/download')}>
              Sign In to Access Downloads
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 880 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
          <div className="feature-icon-box"><Download size={24} /></div>
          <div>
            <h1 style={{ fontSize: '2.1rem' }}>Download Center</h1>
            <p style={{ color: 'var(--text-dim)', margin: '2px 0 0' }}>
              Your purchased products, verified APK releases, and future update downloads.
            </p>
          </div>
        </div>

        {/* Main Android release card matching reference image */}
        <div className={`glass-card ${hasAndroid ? 'glass-card-highlight' : ''}`} style={{ padding: '28px 26px', marginBottom: 22 }}>
          <div className="dl-row">
            <div className="dl-meta">
              <div className="dl-app-icon"><Smartphone size={28} /></div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '1.35rem' }}>ONTIC PRIOR for Android</h2>
                  {hasAndroid ? (
                    <span className="status-badge badge-purchased">Purchased</span>
                  ) : (
                    <span className="status-badge badge-soon">Purchase Required</span>
                  )}
                </div>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginTop: 6 }}>
                  Platform: Android · Build type: <strong>{release?.buildType || 'Universal APK'}</strong> · Version:{' '}
                  <strong>v{release?.versionName || '—'}</strong> · Size:{' '}
                  <strong>{formatBytes(release?.sizeBytes)}</strong> · Released:{' '}
                  <strong>{formatDate(release?.releaseDate)}</strong>
                </div>
              </div>
            </div>

            {hasAndroid ? (
              <button type="button" className="btn-primary" disabled={downloading || !release} onClick={handleDownload}>
                <Download size={17} />
                {downloading ? 'Authorizing…' : 'Download ONTIC PRIOR'}
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={() => navigate('/purchase')}>
                Buy Android — ₹399
              </button>
            )}
          </div>

          {release?.sha256 && (
            <div style={{ marginTop: 14, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
              SHA-256: <span className="mono">{release.sha256}</span>
            </div>
          )}

          {dlError && <div className="notice-box notice-error" style={{ marginTop: 16 }}>{dlError}</div>}
          {dlSuccess && <div className="notice-box notice-ok" style={{ marginTop: 16 }}>{dlSuccess}</div>}
        </div>

        {/* What's New card */}
        <div className="glass-card" style={{ padding: '24px 26px', marginBottom: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.15rem' }}>
              What&apos;s New in v{release?.versionName || '1.0.0'}
            </h3>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#38e8ff', fontSize: '0.8rem' }}>
              <RefreshCw size={14} /> Free updates included with purchase
            </span>
          </div>
          {release?.releaseNotes?.length ? (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
              {release.releaseNotes.map((note) => (
                <li key={note} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, color: '#d6e4fa', fontSize: '0.92rem' }}>
                  <CheckCircle2 size={16} color="#34d399" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-dim)', margin: 0 }}>Release metadata will appear once a published APK artifact is synced in the backend.</p>
          )}
        </div>

        {/* Previous releases / Download history */}
        {history.length > 1 && (
          <div className="glass-card" style={{ padding: '22px 26px', marginBottom: 22 }}>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 12 }}>Release History</h3>
            {history.map((r) => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(56,189,248,0.1)', fontSize: '0.88rem' }}>
                <span>v{r.versionName} (code {r.versionCode}) — {r.buildType}</span>
                <span style={{ color: 'var(--text-dim)' }}>{formatDate(r.releaseDate)} · {formatBytes(r.sizeBytes)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Honest installation note */}
        <div className="glass-card" style={{ padding: '22px 26px' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
            <ShieldAlert size={18} color="#fbbf24" />
            <h3 style={{ fontSize: '1.04rem' }}>Android Installation Instructions</h3>
          </div>
          <p style={{ color: 'var(--text-dim)', margin: 0, fontSize: '0.9rem', lineHeight: 1.65 }}>
            After downloading, tap the APK file in your notification shade or Files app. Because it is distributed
            directly outside Google Play, Android may prompt you to allow &ldquo;Install unknown apps&rdquo; for your
            browser or file manager and show a standard security scan prompt. You may re-download legitimately anytime
            from this account after changing or resetting your phone.
          </p>
        </div>
      </div>
    </section>
  );
}
