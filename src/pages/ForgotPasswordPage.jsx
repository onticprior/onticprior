import React, { useState } from 'react';
import { KeyRound, Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';
import { apiFetch } from '../api.js';

export default function ForgotPasswordPage({ navigate }) {
  const [step, setStep] = useState('request'); // 'request' | 'reset'
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleRequest = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setBusy(true);
    try {
      const data = await apiFetch('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: cleanEmail }),
      });
      setInfo(data.message || 'If an account matches that email, reset instructions have been prepared.');
    } catch (err) {
      setError(err.message || 'Could not process your request right now.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!token.trim()) {
      setError('Enter the reset token.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const data = await apiFetch('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token: token.trim(), password, confirmPassword }),
      });
      setInfo(data.message || 'Password updated successfully.');
      setToken('');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message || 'Could not reset password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout subtitle="Reset access to your ONTIC PRIOR account safely. Existing sessions are signed out after a password change.">
      <h1 style={{ fontSize: '1.9rem', marginBottom: 8 }}>Forgot Password</h1>
      <p style={{ color: 'var(--text-dim)', margin: '0 0 22px', fontSize: '0.93rem' }}>
        {step === 'request'
          ? 'Enter your account email to request a password reset.'
          : 'Enter your reset token and choose a new password.'}
      </p>

      {error && <div className="notice-box notice-error" style={{ marginBottom: 16 }} role="alert">{error}</div>}
      {info && <div className="notice-box notice-ok" style={{ marginBottom: 16 }}>{info}</div>}

      {step === 'request' ? (
        <form onSubmit={handleRequest} noValidate>
          <div className="form-field">
            <label htmlFor="fp-email">Email Address</label>
            <input
              id="fp-email"
              className="form-input"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={busy}>
            <KeyRound size={17} />
            <span>{busy ? 'Sending…' : 'Request Reset Link'}</span>
          </button>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.84rem', marginTop: 14 }}>
            Already have a reset token?{' '}
            <button type="button" className="auth-inline-link" onClick={() => { setError(''); setInfo(''); setStep('reset'); }}>
              Enter token
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleReset} noValidate>
          <div className="form-field">
            <label htmlFor="rp-token">Reset Token</label>
            <input
              id="rp-token"
              className="form-input"
              type="text"
              placeholder="Paste your reset token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="rp-password">New Password</label>
            <div className="password-wrap">
              <input
                id="rp-password"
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
            <label htmlFor="rp-confirm">Confirm New Password</label>
            <input
              id="rp-confirm"
              className="form-input"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={busy}>
            <KeyRound size={17} />
            <span>{busy ? 'Updating…' : 'Update Password'}</span>
          </button>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.84rem', marginTop: 14 }}>
            <button type="button" className="auth-inline-link" onClick={() => { setError(''); setInfo(''); setStep('request'); }}>
              Back to request form
            </button>
          </p>
        </form>
      )}

      <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginTop: 18, marginBottom: 0 }}>
        Remembered your password?{' '}
        <button type="button" className="auth-inline-link" onClick={() => navigate('/login')}>
          Login
        </button>
      </p>
    </AuthLayout>
  );
}
