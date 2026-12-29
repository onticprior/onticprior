/**
 * Product copy strictly grounded in the real ONTIC PRIOR Android source code (`com.onticprior.app`).
 * No unimplemented claims, no invented customer counts, no legacy upstream naming.
 */

export const FEATURES = [
  {
    id: 'voice',
    icon: 'Mic',
    title: 'Voice Interaction',
    summary: 'Wake word "Wake up Ontic Prior", continuous listening, and spoken replies.',
    whatItDoes:
      'Supports hands-free activation with the phrase "Wake up Ontic Prior" (using an optional downloadable 17 MB offline keyword detector), one-tap voice commands, continuous multi-command listening, and spoken replies through Android System TTS, downloadable on-device Kokoro (English), or optional cloud TTS.',
    benefit:
      'Issue follow-up requests naturally without reopening the app or tapping the microphone after every single answer, with silent SpeechRecognizer start/stop handling to reduce repetitive activation beeps.',
    howItWorks:
      'A foreground microphone service captures speech while listening is enabled. Offline English (Kroko) and offline Hindi/Hinglish (Whisper INT8) models can be downloaded inside Settings; otherwise Android/Google SpeechRecognizer is used.',
    internet: 'Hybrid — offline with downloaded Whisper/Kroko/Kokoro models; online when using Google SpeechRecognizer or cloud AI/TTS.',
    permissions: 'RECORD_AUDIO, FOREGROUND_SERVICE_MICROPHONE, POST_NOTIFICATIONS.',
    limitations:
      'The 17 MB wake-word model must be downloaded in Settings before hands-free wake detection activates. Background listening can be restricted by aggressive OEM battery managers unless set to Unrestricted.',
  },
  {
    id: 'automation',
    icon: 'Layers',
    title: 'Task Automation',
    summary: 'User-requested taps, scrolling, typing, app launches, media, and WhatsApp flows.',
    whatItDoes:
      'Performs everyday phone actions you explicitly ask for — opening apps, toggling volume/flashlight/media playback, setting alarms or timers, placing calls with confirmation, navigating screens, typing into text fields, and running multi-step app tasks.',
    benefit:
      'Saves repetitive taps across apps using natural voice or typed requests, with confirmation prompts before sensitive actions like calling or sending messages.',
    howItWorks:
      'Instant device actions use standard Android intents and APIs. Screen-interaction workflows use Android Accessibility APIs only while enabled by the user and never inside paused sensitive apps.',
    internet: 'Instant device commands work offline; multi-step AI-guided automation requires an active AI model connection.',
    permissions: 'Android Accessibility Service (user-enabled), optional READ_CONTACTS / CALL_PHONE / SET_ALARM.',
    limitations:
      'Android requires manual user enablement of Accessibility Services and may show "Restricted setting" for sideloaded APKs until allowed in App Info.',
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI Assistance & Models',
    summary: 'Bring your own API keys for Gemini, Claude, OpenAI, Groq, OpenRouter, or local servers.',
    whatItDoes:
      'Connects directly to your chosen AI model provider with ordered fallback support. Includes a dedicated Chat tab, streaming spoken replies, and support for OpenAI-compatible local servers (LM Studio / Ollama / custom HTTPS endpoints).',
    benefit:
      'You keep full control over which AI model powers your assistant, your usage budget, and your provider account — with no recurring ONTIC PRIOR subscription fee.',
    howItWorks:
      'API keys are encrypted at rest on your phone using Android Keystore AES-GCM and sent directly from your device to the provider you configure.',
    internet: 'Online for cloud models (Gemini, Claude, OpenAI, Groq, OpenRouter); local Wi-Fi or offline for compatible local servers.',
    permissions: 'INTERNET, ACCESS_NETWORK_STATE.',
    limitations:
      'Cloud AI responses depend on your own provider API account, quotas, and terms. ONTIC PRIOR does not bundle paid cloud AI credits inside the ₹399 one-time app purchase.',
  },
  {
    id: 'memory',
    icon: 'Database',
    title: 'Local SQLite Memory & Chat',
    summary: 'Automatic conversation history, long-term facts, preferences, and local auto-backup.',
    whatItDoes:
      'Automatically saves conversations, messages, user preferences, learned facts, and command history inside a local Room/SQLite database (`ontic_prior.db`). Provides a dedicated Chat tab to browse, resume, create, or delete individual conversations.',
    benefit:
      'Conversations and useful preferences persist across app restarts and phone reboots without manual saving, and only bounded relevant context is passed when you allow cloud AI access.',
    howItWorks:
      'Runs background-thread database transactions with deduplication, conflict updates, schema migrations that preserve existing data, and automatic internal local backup inside app storage.',
    internet: '100% local storage — works offline for browsing history and managing memories.',
    permissions: 'No extra storage permission required (uses private app storage).',
    limitations:
      'Data stays on your device rather than syncing to an ONTIC PRIOR cloud server. Clearing app data or uninstalling removes local conversations.',
  },
  {
    id: 'privacy',
    icon: 'ShieldCheck',
    title: 'Privacy & App Protection',
    summary: 'Pause ONTIC PRIOR’s own screen reading and taps when sensitive apps are open.',
    whatItDoes:
      'Provides visible per-app toggles directly at the top of Settings for Google Pay, PhonePe, Paytm, and any custom package you add, plus a master "Pause on Selected Sensitive Apps" switch and a read-only pause log.',
    benefit:
      'Gives clear transparency and control so ONTIC PRIOR immediately stops reading screen nodes, taking screenshots, automating taps, sharing screen context, or storing screen data while selected apps are active — and fails safe when the foreground app cannot be verified.',
    howItWorks:
      'Checks foreground application windows on Accessibility window transitions and enforces guards across screen capture, node labeling, Phone Agent tools, and memory storage.',
    internet: 'Works completely offline.',
    permissions: 'Uses the already-enabled Accessibility window events (no separate monitoring permission).',
    limitations:
      'ONTIC PRIOR does not monitor bank accounts, block malware, or prevent unauthorized transactions. Android forbids third-party apps from silently disabling their own Accessibility Service, so payment apps like Google Pay may still warn while Accessibility remains enabled globally.',
  },
  {
    id: 'multilingual',
    icon: 'Globe',
    title: 'Hindi, English & Hinglish',
    summary: 'Bilingual UI localization, Devanagari normalization, and natural reply matching.',
    whatItDoes:
      'Accepts commands in Hindi (Devanagari), Hinglish (mixed Roman Hindi-English), and English, maps common localized app names and verbs accurately, and replies in the language you speak or choose in Settings.',
    benefit:
      'Speak naturally in everyday Indian English, Hindi, or mixed phrasing without translating every command into rigid English sentences.',
    howItWorks:
      'Combines an offline multilingual intent/normalization engine with optional downloadable Whisper INT8 models (for offline Hindi/Hinglish) or Android 14+ language detection on Google SpeechRecognizer.',
    internet: 'Hybrid — offline with downloaded Whisper INT8; online with Google hi-IN recognition and cloud AI models.',
    permissions: 'RECORD_AUDIO.',
    limitations:
      'Kokoro on-device neural voice is English-only; Hindi and Hinglish replies automatically route to Android System TTS (`hi-IN`).',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    title: 'Visit the official ONTIC PRIOR website',
    body: 'Review real Android capabilities, platform availability, privacy disclosures, and pricing before purchasing.',
  },
  {
    title: 'Create an account or sign in with Google',
    body: 'Sign in using official Google OAuth so your purchase entitlement is securely tied to your account across devices.',
  },
  {
    title: 'Select the Android version',
    body: 'Android is available now as a ₹399 one-time purchase. Windows and Linux remain marked Coming Soon and cannot be bought yet.',
  },
  {
    title: 'Purchase ONTIC PRIOR',
    body: 'Start checkout from the Purchase page. The backend creates a verified ₹399 INR order before opening payment.',
  },
  {
    title: 'Complete payment',
    body: 'Pay using supported methods shown by Razorpay (such as UPI, Google Pay, PhonePe, or cards, depending on account enablement).',
  },
  {
    title: 'Server verifies your payment',
    body: 'The backend verifies the Razorpay signature and fetches payment status server-side. Frontend callbacks alone never grant access.',
  },
  {
    title: 'Account receives permanent purchase entitlement',
    body: 'Once verified, your account stores an active Android entitlement in SQLite so you can re-download whenever needed.',
  },
  {
    title: 'Open the Download Center',
    body: 'View the live release version, Universal APK build type, real file size, release date, SHA-256 checksum, and release notes.',
  },
  {
    title: 'Download the universal Android APK',
    body: 'Each click requests a short-lived authorized download token from the backend and streams the verified universal APK.',
  },
  {
    title: 'Install the application on Android',
    body: 'Open the downloaded APK from your browser or Files app. Approve Android’s standard "Install unknown apps" prompt if asked.',
  },
  {
    title: 'Complete initial setup inside ONTIC PRIOR',
    body: 'Grant Microphone permission, optionally enable Accessibility Service and Display over other apps, configure your preferred AI model API key, and download any optional offline voice models.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What is ONTIC PRIOR?',
    a: 'ONTIC PRIOR is a personal AI assistant for Android designed around voice commands, floating-bubble access, user-requested device automation, Hindi/English/Hinglish understanding, local SQLite chat memory, and transparent privacy controls.',
  },
  {
    q: 'Which platform is currently supported?',
    a: 'Only Android (universal APK, Android 8.0 / API 26 and newer) is currently available for purchase and download.',
  },
  {
    q: 'Are Windows and Linux available?',
    a: 'No. Windows (planned ₹699) and Linux (planned ₹699) are listed as Coming Soon and are not purchasable or downloadable yet.',
  },
  {
    q: 'What does the Android version cost?',
    a: 'The Android edition costs ₹399 INR as a one-time purchase.',
  },
  {
    q: 'Is the ₹399 payment recurring or a one-time purchase?',
    a: 'It is a single one-time purchase. There is no monthly ONTIC PRIOR subscription and no automatic renewal. (Note: any external cloud AI provider API keys you choose to connect are billed directly by that provider according to their own free or paid plans.)',
  },
  {
    q: 'How do I purchase?',
    a: 'Sign in with Google on this website, open the Purchase page, click "Buy Android — ₹399", and complete payment through Razorpay. Access unlocks immediately after server-side verification.',
  },
  {
    q: 'Can I pay using Google Pay?',
    a: 'Yes, when UPI / Google Pay is enabled on the Razorpay checkout screen. Google Pay acts as a payment method inside Razorpay; payment verification is always performed securely by the backend server.',
  },
  {
    q: 'How do I download after payment?',
    a: 'Open the Download Center from the navigation bar or your Account page. Click "Download ONTIC PRIOR" to generate a short-lived secure link and download the verified universal APK.',
  },
  {
    q: 'Can I reinstall the application later?',
    a: 'Yes. Your purchase entitlement stays attached to your Google account, so you can sign in anytime and re-download the latest released APK from the Download Center.',
  },
  {
    q: 'How do future updates work?',
    a: 'When a newer Android version is published, it appears in the Download Center with its version number, release notes, and file size. Existing Android purchasers can download updates covered by their purchase entitlement at no extra app fee. Installing an APK update still requires standard Android user confirmation.',
  },
  {
    q: 'Why is Google login required?',
    a: 'Google Sign-In provides a verified account identity without storing passwords. It links your payment, purchase entitlement, update access, and download history securely across devices.',
  },
  {
    q: 'What happens if I change my phone?',
    a: 'Sign in with the same Google account on your new phone, open the Download Center, and download the universal APK again. (Note: local SQLite chat history stored inside the old phone is not synced to our servers.)',
  },
  {
    q: 'What Android permissions are required?',
    a: 'Microphone (`RECORD_AUDIO` and `FOREGROUND_SERVICE_MICROPHONE`) is required for voice commands. Notifications (`POST_NOTIFICATIONS`) displays the ongoing listening status. Optional permissions include Accessibility Service (for user-requested screen reading, taps, typing, and scrolling), Display over other apps (bubble fallback), Contacts/Call/Alarm (only for those actions), and Battery Optimization exemption (for background stability).',
  },
  {
    q: 'Does ONTIC PRIOR need internet?',
    a: 'Basic local features — browsing saved SQLite chat history, managing memories, instant device commands (flashlight, volume, timers, opening apps), and optional downloaded offline Whisper/Kroko/Kokoro models — work offline. Cloud AI models (Gemini, Claude, OpenAI, Groq, OpenRouter), Google SpeechRecognizer, account sign-in, purchases, and downloads require internet.',
  },
  {
    q: 'Does ONTIC PRIOR use external AI APIs?',
    a: 'Yes, when you configure a cloud AI provider API key (such as Google Gemini, Anthropic Claude, OpenAI, Groq, or OpenRouter). Requests go directly from your Android app to the provider you configured using your own encrypted API key.',
  },
  {
    q: 'Will ONTIC PRIOR conflict with Google Pay or banking apps?',
    a: 'In Settings → Privacy & App Protection, you can pause ONTIC PRIOR’s own screen reading, screenshots, and automation whenever Google Pay, PhonePe, Paytm, or other selected apps are open. However, Android forbids apps from silently disabling Accessibility globally, so Google Pay may still show a safety warning while any Accessibility Service is turned on in Android Settings. You can disable Accessibility manually via the provided shortcut before paying.',
  },
  {
    q: 'How do I contact support?',
    a: 'Use the Contact & Support page to submit a ticket (Purchase/Payment, Download, Account/Login, Technical, or Privacy) or email the configured support address shown there.',
  },
  {
    q: 'What happens if payment succeeds but the purchase does not activate?',
    a: 'Razorpay sends signed webhook notifications to our backend, and our verification endpoint checks payment status directly with Razorpay. If a network glitch delayed activation, wait a minute, refresh your Account/Download Center page, or submit a "Purchase / payment issue" ticket with your Razorpay Payment ID — never re-pay unnecessarily.',
  },
];
