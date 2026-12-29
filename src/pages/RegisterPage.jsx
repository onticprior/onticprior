import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import AuthLayout, { GoogleGIcon } from '../components/AuthLayout.jsx';
import { apiFetch, apiUrl } from '../api.js';

export default function RegisterPage({
  siteConfig,
  account,
  accountLoaded = true,
  navigate,
  onAccountUpdated,
  returnTo = '/download',
}) {
  const user = account?.user;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const safeReturn =
    returnTo && returnTo.startsWith('/') && !returnTo.startsWith('//') &&
    !['/login', '/register', '/forgot-password', '/account', '/'].includes(returnTo.split('?')[0])
      ? returnTo
      : '/download';
  const googleEnabled = Boolean(siteConfig?.authProviders?.google?.enabled);

  // Route guard: never show Create Account to an already-authenticated user.
  useEffect(() => {
    if (accountLoaded && user) {
      navigate(safeReturn, { replace: true });
    }
  }, [accountLoaded, user, safeReturn, navigate]);

  const startGoogle = () => {
    window.location.href = apiUrl(`/api/auth/google/start?returnTo=${encodeURIComponent(safeReturn)}`);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password.length > 128) {
      setError('Password must be 128 characters or fewer.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setBusy(true);
    try {
      await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          password,
          confirmPassword,
        }),
      });
      // Confirm the backend session cookie persisted before redirecting to Download Center.
      let verified;
      try {
        verified = await apiFetch('/api/auth/me');
      } catch {
        throw new Error(
          'Your account was created, but your browser blocked the cross-origin session cookie. Please allow cookies for this site or try Chrome/Edge and then sign in.',
        );
      }
      if (!verified?.user) {
        throw new Error('Account created, but session could not be verified. Please sign in.');
      }
      onAccountUpdated?.(verified);
      navigate(safeReturn, { replace: true });
    } catch (err) {
      setError(err.message || 'Could not create your account. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!accountLoaded) {
    return (
      <AuthLayout>
        <p style={{ color: 'var(--text-dim)', margin: '18px 0', textAlign: 'center' }}>
          Checking your session…
        </p>
      </AuthLayout>
    );
  }

  if (user) {
    return null;
  }

  return (
    <AuthLayout subtitle="Create your ONTIC PRIOR account to manage your one-time Android purchase and downloads securely.">
      <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>Create Account</h1>
      <p style={{ color: 'var(--text-dim)', margin: '0 0 22px', fontSize: '0.95rem' }}>
        Start your ONTIC PRIOR account in seconds
      </p>

      {error && (
        <div className="notice-box notice-error" style={{ marginBottom: 16 }} role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleRegister} noValidate>
        <div className="form-field">
          <label htmlFor="reg-name">Full Name</label>
          <input
            id="reg-name"
            className="form-input"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="reg-email">Email Address</label>
          <input
            id="reg-email"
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
          <label htmlFor="reg-password">Password</label>
          <div className="password-wrap">
            <input
              id="reg-password"
              className="form-input"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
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

        <div className="form-field">
          <label htmlFor="reg-confirm">Confirm Password</label>
          <div className="password-wrap">
            <input
              id="reg-confirm"
              className="form-input"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirm((v) => !v)}
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 4 }} disabled={busy}>
          <UserPlus size={17} />
          <span>{busy ? 'Creating Account…' : 'Create Account'}</span>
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

      <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginTop: 20, marginBottom: 4 }}>
        Already have an account?{' '}
        <button
          type="button"
          className="auth-inline-link"
          onClick={() => navigate(`/login?returnTo=${encodeURIComponent(safeReturn)}`)}
        >
          Login
        </button>
      </p>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.74rem', marginTop: 12, marginBottom: 0 }}>
        By creating an account, you agree to our{' '}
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
