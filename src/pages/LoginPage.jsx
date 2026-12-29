import React, { useState } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import AuthLayout, { GoogleGIcon } from '../components/AuthLayout.jsx';
import { apiFetch, apiUrl } from '../api.js';

export default function LoginPage({ siteConfig, navigate, onAccountUpdated, returnTo = '/account' }) {
  const params = new URLSearchParams(window.location.search);
  const oauthError = params.get('error');
  const googleEnabled = Boolean(siteConfig?.authProviders?.google?.enabled);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const safeReturn = returnTo.startsWith('/') && !returnTo.startsWith('//') ? returnTo : '/account';

  const startGoogle = () => {
    window.location.href = apiUrl(`/api/auth/google/start?returnTo=${encodeURIComponent(safeReturn)}`);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setBusy(true);
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: cleanEmail, password }),
      });
      onAccountUpdated?.(data);
      navigate(safeReturn);
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials and try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>Welcome Back</h1>
      <p style={{ color: 'var(--text-dim)', margin: '0 0 22px', fontSize: '0.95rem' }}>
        Sign in to your ONTIC PRIOR account
      </p>

      {oauthError && (
        <div className="notice-box notice-warn" style={{ marginBottom: 16 }}>
          {oauthError === 'google_oauth_not_configured'
            ? 'Google Sign-In is not configured on the backend server yet. Complete server-side Google OAuth setup and restart the backend.'
            : `Sign-in did not complete (${oauthError}). Please try again.`}
        </div>
      )}

      {error && (
        <div className="notice-box notice-error" style={{ marginBottom: 16 }} role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} noValidate>
        <div className="form-field">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            className="form-input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label htmlFor="login-password">Password</label>
            <button
              type="button"
              className="auth-inline-link"
              onClick={() => navigate('/forgot-password')}
            >
              Forgot Password?
            </button>
          </div>
          <div className="password-wrap">
            <input
              id="login-password"
              className="form-input"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 4 }} disabled={busy}>
          <LogIn size={17} />
          <span>{busy ? 'Signing in…' : 'Login'}</span>
        </button>
      </form>

      <div className="divider-or">or</div>

      <button type="button" className="google-btn" onClick={startGoogle}>
        <GoogleGIcon />
        <span>Continue with Google</span>
      </button>

      {!googleEnabled && (
        <p style={{ color: 'var(--warn)', fontSize: '0.78rem', marginTop: 10, lineHeight: 1.45 }}>
          Backend OAuth pending: configure Google Sign-In on the API server with redirect URI{' '}
          <span className="mono">{siteConfig?.googleRedirectUri || '/api/auth/google/callback'}</span>.
        </p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
        <button type="button" className="social-disabled-btn" disabled>
          <span>Continue with Apple</span>
          <span className="status-badge badge-soon">Coming Soon</span>
        </button>
        <button type="button" className="social-disabled-btn" disabled>
          <span>Continue with Microsoft</span>
          <span className="status-badge badge-soon">Coming Soon</span>
        </button>
      </div>

      <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginTop: 20, marginBottom: 4 }}>
        Don&apos;t have an account?{' '}
        <button
          type="button"
          className="auth-inline-link"
          onClick={() => navigate(`/register?returnTo=${encodeURIComponent(safeReturn)}`)}
        >
          Create New Account
        </button>
      </p>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.74rem', marginTop: 12, marginBottom: 0 }}>
        By signing in, you agree to our{' '}
        <button type="button" className="auth-inline-link" onClick={() => navigate('/terms')}>
          Terms
        </button>{' '}
        and{' '}
        <button type="button" className="auth-inline-link" onClick={() => navigate('/privacy')}>
          Privacy Policy
        </button>.
      </p>
    </AuthLayout>
  );
}
