import React from 'react';

function PlaceholderNotice({ siteConfig }) {
  return (
    <div className="notice-box notice-warn" style={{ marginBottom: 22 }}>
      Operator configuration notice: Legal entity details below use placeholders (
      <strong>{siteConfig?.businessLegalName || '[Your Registered Business Name]'}</strong>,{' '}
      <strong>{siteConfig?.businessLocation || '[Your City, State, India]'}</strong>). Review and update these with
      your actual business identity and counsel to align with applicable Indian laws before going live.
    </div>
  );
}

export function TermsPage({ siteConfig }) {
  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-header">
          <h1>Terms &amp; <span className="gradient-text">Conditions</span></h1>
          <p>Effective for digital purchases made on the official ONTIC PRIOR website.</p>
        </div>
        <div className="glass-card prose-card">
          <PlaceholderNotice siteConfig={siteConfig} />
          <h2>1. Operator &amp; Product</h2>
          <p>
            ONTIC PRIOR is distributed by {siteConfig?.businessLegalName || '[Your Registered Business Name]'} (
            {siteConfig?.businessLocation || '[Your City, State, India]'}). Only the Android universal APK edition is
            currently offered for purchase; Windows and Linux are marked Coming Soon and are not sold yet.
          </p>
          <h2>2. One-Time Purchase License</h2>
          <p>
            Purchasing ONTIC PRIOR for Android (₹399 INR or current configured price) grants a personal, non-transferable
            right to download and install the Android application under your Google account. There is no recurring
            ONTIC PRIOR monthly subscription.
          </p>
          <h2>3. Payment Verification &amp; Digital Delivery</h2>
          <p>
            Orders are fulfilled only after server-side payment verification through Razorpay (or the configured
            payment provider). Once verified, the Download Center provides short-lived authorized links to download the
            universal APK, including legitimate re-downloads after device resets or upgrades.
          </p>
          <h2>4. Third-Party AI Providers &amp; User Responsibilities</h2>
          <p>
            Cloud AI models (such as Gemini, Claude, OpenAI, Groq, or OpenRouter) require your own provider API keys
            and are governed directly by those providers&apos; terms and usage quotas. You are responsible for reviewing
            actions requested through Android Accessibility automation and obeying Android platform security prompts.
          </p>
          <h2>5. Updates</h2>
          <p>
            Future Android releases published for this product edition are made available through the Download Center
            under your existing purchase entitlement. Standard Android confirmation prompts still apply when installing
            updates.
          </p>
          <h2>6. Contact</h2>
          <p>Questions: <a href={`mailto:${siteConfig?.supportEmail || 'onticprior@gmail.com'}`} style={{ color: 'var(--cyan-bright)' }}>{siteConfig?.supportEmail || 'onticprior@gmail.com'}</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage({ siteConfig }) {
  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-header">
          <h1>Privacy <span className="gradient-text">Policy</span></h1>
          <p>Clear explanation of what our website backend and Android application collect and process.</p>
        </div>
        <div className="glass-card prose-card">
          <PlaceholderNotice siteConfig={siteConfig} />
          <h2>1. Information We Store on the Website Backend</h2>
          <ul>
            <li>Google OAuth account profile: verified email, display name, avatar URL, and Google subject ID.</li>
            <li>Purchase records: order IDs, Razorpay payment IDs, currency, amount, status, and entitlement records (never card/UPI PINs).</li>
            <li>Download records: release version downloaded, timestamp, and hashed IP identifier.</li>
            <li>Support submissions: name, email, category, and message you voluntarily send.</li>
          </ul>
          <h2>2. Android App Local Storage &amp; External AI APIs</h2>
          <p>
            The Android app stores chat history, long-term memory, and command history locally on your phone in SQLite
            (<code>ontic_prior.db</code>) and encrypts your AI provider API keys using Android Keystore. When you use a
            cloud AI provider or Google SpeechRecognizer, requests leave your device directly to those third-party
            services.
          </p>
          <h2>3. Sensitive App Pause Behavior</h2>
          <p>
            Settings → Privacy &amp; App Protection lets you pause ONTIC PRIOR&apos;s own screen reading, screenshots,
            and automation while selected apps (such as Google Pay, PhonePe, or Paytm) are open. ONTIC PRIOR does not
            monitor banking transactions or replace OS security.
          </p>
          <h2>4. Your Rights &amp; Contact</h2>
          <p>
            To request account or ticket deletion, email{' '}
            <strong><a href={`mailto:${siteConfig?.supportEmail || 'onticprior@gmail.com'}`} style={{ color: 'var(--cyan-bright)' }}>{siteConfig?.supportEmail || 'onticprior@gmail.com'}</a></strong> from your registered Google email.
          </p>
        </div>
      </div>
    </section>
  );
}

export function RefundPolicyPage({ siteConfig }) {
  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-header">
          <h1>Refund <span className="gradient-text">Policy</span></h1>
          <p>Digital purchase refund request procedure for ONTIC PRIOR.</p>
        </div>
        <div className="glass-card prose-card">
          <PlaceholderNotice siteConfig={siteConfig} />
          <h2>1. Digital Product Nature</h2>
          <p>
            ONTIC PRIOR for Android is a digital APK product delivered immediately to your account Download Center upon
            server-verified payment.
          </p>
          <h2>2. Duplicate Charges &amp; Non-Delivery</h2>
          <p>
            If your payment succeeded in Razorpay but failed to unlock your Download Center, or if you were charged twice
            for the same account, contact support with your Payment ID. Duplicate verified payments or unresolved
            delivery failures are eligible for verification and refund review.
          </p>
          <h2>3. Request Procedure</h2>
          <p>
            Submit a ticket under <strong>Purchase / payment issue</strong> on the Support page or email{' '}
            <strong><a href={`mailto:${siteConfig?.supportEmail || 'onticprior@gmail.com'}`} style={{ color: 'var(--cyan-bright)' }}>{siteConfig?.supportEmail || 'onticprior@gmail.com'}</a></strong> with your registered Google email
            and Razorpay Payment ID. Approved refunds are processed back to the original payment method through Razorpay
            subject to bank/UPI timelines.
          </p>
          <h2>4. Note on Coming Soon Platforms</h2>
          <p>
            Windows and Linux editions are not yet purchasable, so no payment is collected for them today.
          </p>
        </div>
      </div>
    </section>
  );
}
