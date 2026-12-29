import React from 'react';

export default function SecurityPage({ siteConfig }) {
  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 920 }}>
        <div className="section-header">
          <div className="eyebrow-pill">Honest Disclosures</div>
          <h1>Security &amp; <span className="gradient-text">Privacy</span></h1>
          <p>
            How ONTIC PRIOR handles accounts, payments, protected APK downloads, device permissions, and external AI
            providers — written directly from the actual implementation.
          </p>
        </div>

        <div className="glass-card prose-card">
          <h2>Account Data &amp; Google Authentication</h2>
          <p>
            Sign-in uses Google OAuth 2.0 Authorization Code flow handled on the backend server. We store only your
            verified Google subject ID, email address, display name, and avatar URL to identify your account and link
            your one-time purchases. Session tokens are stored hashed in SQLite and delivered via an{' '}
            <code>HttpOnly; SameSite=Lax</code> cookie (<code>Secure</code> in production HTTPS).
          </p>

          <h2>One-Time Payment Verification</h2>
          <p>
            Payments are processed through Razorpay (or a configured modular payment adapter). Secret payment keys never
            appear in React frontend code. Every checkout result is verified on the backend with HMAC-SHA256 signature
            validation and a server-side payment status fetch before granting a permanent purchase entitlement.
          </p>

          <h2>Protected APK Downloads</h2>
          <p>
            APK files are stored outside the public web root. Clicking Download requires a valid authenticated session
            and an active database entitlement, which mints a short-lived (5-minute) download token. Download requests
            are logged with a hashed IP identifier and timestamp for abuse prevention.
          </p>

          <h2>External AI Providers &amp; Local Processing</h2>
          <p>
            Not all processing is offline. Instant device commands, local SQLite conversation storage (<code>ontic_prior.db</code>),
            and optional downloaded offline voice models (Whisper INT8, Kroko EN, Kokoro EN) run on your phone. When you
            configure a cloud AI model (Google Gemini, Anthropic Claude, OpenAI, Groq, OpenRouter), your prompts and any
            bounded context you allow are sent directly from your device to that provider using your own encrypted key.
          </p>

          <h2>Android Accessibility &amp; Privacy &amp; App Protection</h2>
          <p>
            Accessibility permission is requested only to read on-screen controls and execute taps, typing, or scrolling
            that you request. Inside Android Settings → <strong>Privacy &amp; App Protection</strong>, you can toggle
            <strong> Pause on Selected Sensitive Apps</strong> (including Google Pay, PhonePe, Paytm, and custom apps).
            When a selected app is in the foreground — or foreground detection is uncertain — ONTIC PRIOR pauses only
            its own screen reading, screenshots, taps, cloud screen sharing, and screen-content storage, and resumes
            once you leave.
          </p>
          <p>
            ONTIC PRIOR does <strong>not</strong> monitor bank accounts, block malware, or prevent unauthorized
            transactions, and Android forbids third-party apps from silently disabling their own Accessibility Service.
            If a payment app warns while Accessibility is active, use the provided shortcut to turn Accessibility off
            manually in Android Settings before completing payment.
          </p>

          <h2>Logging Out &amp; Support Contact</h2>
          <p>
            Logging out deletes your active session hash on the server immediately and clears your browser session cookie.
            For account, deletion, or privacy inquiries, contact{' '}
            <strong><a href={`mailto:${siteConfig?.supportEmail || 'onticprior@gmail.com'}`} style={{ color: 'var(--cyan-bright)' }}>{siteConfig?.supportEmail || 'onticprior@gmail.com'}</a></strong> or submit a Privacy request on
            the Support page.
          </p>
        </div>
      </div>
    </section>
  );
}
