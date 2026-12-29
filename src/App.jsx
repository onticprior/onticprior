import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import FeaturesPage from './pages/FeaturesPage.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import PlatformsPage from './pages/PlatformsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import SecurityPage from './pages/SecurityPage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import SupportPage from './pages/SupportPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import PurchasePage from './pages/PurchasePage.jsx';
import DownloadCenterPage from './pages/DownloadCenterPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import { TermsPage, PrivacyPolicyPage, RefundPolicyPage } from './pages/PolicyPages.jsx';
import { apiFetch } from './api.js';

const FALLBACK_PRODUCTS = [
  {
    id: 'android',
    platform: 'Android',
    name: 'ONTIC PRIOR for Android',
    priceInr: 399,
    status: 'available',
    purchasable: true,
    description: 'Get the ONTIC PRIOR Android application with a single payment. No monthly subscription.',
    features: [
      'One-time purchase — no monthly fees',
      'Voice control, continuous listening & floating bubble',
      'Local SQLite chat history & automatic memory',
      'Hindi, English & Hinglish support',
      'Universal APK with future update access',
    ],
  },
  {
    id: 'windows',
    platform: 'Windows',
    name: 'ONTIC PRIOR for Windows',
    priceInr: 699,
    status: 'coming_soon',
    purchasable: false,
    description: 'ONTIC PRIOR for Windows is planned for a future release.',
    features: ['Planned Windows x64 desktop companion', 'Not purchasable or downloadable yet'],
  },
  {
    id: 'linux',
    platform: 'Linux',
    name: 'ONTIC PRIOR for Linux',
    priceInr: 699,
    status: 'coming_soon',
    purchasable: false,
    description: 'ONTIC PRIOR for Linux is planned for a future release.',
    features: ['Planned native Linux desktop release', 'Not purchasable or downloadable yet'],
  },
];

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(pathname) {
  if (BASE_PREFIX && (pathname === BASE_PREFIX || pathname.startsWith(`${BASE_PREFIX}/`))) {
    return pathname.slice(BASE_PREFIX.length) || '/';
  }
  return pathname || '/';
}

function withBase(path) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PREFIX}${clean}`;
}

function safePostAuthPath(raw) {
  const s = String(raw || '').trim();
  if (!s.startsWith('/') || s.startsWith('//')) return '/download';
  const pathname = s.split('?')[0].replace(/\/+$/, '') || '/';
  if (
    pathname === '/' ||
    pathname === '/account' ||
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/forgot-password'
  ) {
    return '/download';
  }
  return s;
}

export default function App() {
  const [fullPath, setFullPath] = useState(stripBase(window.location.pathname) + window.location.search);
  const [siteConfig, setSiteConfig] = useState(null);
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [account, setAccount] = useState(null);
  const [accountLoaded, setAccountLoaded] = useState(false);

  const route = fullPath.split('?')[0] || '/';
  const params = new URLSearchParams(fullPath.split('?')[1] || '');

  const navigate = useCallback((to, options = {}) => {
    const targetUrl = withBase(to);
    if (options.replace) {
      window.history.replaceState({}, '', targetUrl);
    } else {
      window.history.pushState({}, '', targetUrl);
    }
    setFullPath(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAccountUpdated = useCallback((nextAccount) => {
    setAccount(nextAccount);
    setAccountLoaded(true);
  }, []);

  const refreshAccount = useCallback(async () => {
    try {
      const d = await apiFetch('/api/auth/me');
      setAccount(d);
      return d;
    } catch {
      setAccount(null);
      return null;
    } finally {
      setAccountLoaded(true);
    }
  }, []);

  useEffect(() => {
    const onPop = () => setFullPath(stripBase(window.location.pathname) + window.location.search);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    apiFetch('/api/site-config').then(setSiteConfig).catch(() => {});
    apiFetch('/api/products')
      .then((d) => { if (Array.isArray(d.products) && d.products.length) setProducts(d.products); })
      .catch(() => {});
    refreshAccount();
  }, [refreshAccount]);

  const handleLogout = async () => {
    await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setAccount(null);
    setAccountLoaded(true);
    navigate('/login', { replace: true });
  };

  let content;
  switch (route) {
    case '/features':
      content = <FeaturesPage navigate={navigate} />;
      break;
    case '/how-it-works':
      content = <HowItWorksPage navigate={navigate} />;
      break;
    case '/platforms':
      content = <PlatformsPage products={products} navigate={navigate} account={account} />;
      break;
    case '/about':
      content = <AboutPage />;
      break;
    case '/security':
      content = <SecurityPage siteConfig={siteConfig} />;
      break;
    case '/faq':
      content = <FaqPage navigate={navigate} />;
      break;
    case '/support':
      content = <SupportPage siteConfig={siteConfig} account={account} />;
      break;
    case '/login':
      content = (
        <LoginPage
          siteConfig={siteConfig}
          account={account}
          accountLoaded={accountLoaded}
          oauthError={params.get('error') || ''}
          navigate={navigate}
          onAccountUpdated={handleAccountUpdated}
          returnTo={safePostAuthPath(params.get('returnTo') || params.get('return_to'))}
        />
      );
      break;
    case '/register':
      content = (
        <RegisterPage
          siteConfig={siteConfig}
          account={account}
          accountLoaded={accountLoaded}
          navigate={navigate}
          onAccountUpdated={handleAccountUpdated}
          returnTo={safePostAuthPath(params.get('returnTo') || params.get('return_to'))}
        />
      );
      break;
    case '/forgot-password':
      content = <ForgotPasswordPage navigate={navigate} />;
      break;
    case '/purchase':
      content = (
        <PurchasePage
          products={products}
          account={account}
          accountLoaded={accountLoaded}
          siteConfig={siteConfig}
          navigate={navigate}
          onAccountUpdated={handleAccountUpdated}
        />
      );
      break;
    case '/download':
      content = (
        <DownloadCenterPage
          account={account}
          accountLoaded={accountLoaded}
          navigate={navigate}
          onRefreshAccount={refreshAccount}
        />
      );
      break;
    case '/account':
      content = <AccountPage account={account} accountLoaded={accountLoaded} navigate={navigate} onLogout={handleLogout} />;
      break;
    case '/terms':
      content = <TermsPage siteConfig={siteConfig} />;
      break;
    case '/privacy':
      content = <PrivacyPolicyPage siteConfig={siteConfig} />;
      break;
    case '/refund':
      content = <RefundPolicyPage siteConfig={siteConfig} />;
      break;
    default:
      content = <HomePage navigate={navigate} products={products} account={account} accountLoaded={accountLoaded} />;
      break;
  }

  return (
    <div className="app-shell">
      <div className="bg-grid-overlay" />
      <Navbar route={route} navigate={navigate} account={account} accountLoaded={accountLoaded} />
      <main className="page-content">{content}</main>
      <Footer navigate={navigate} siteConfig={siteConfig} />
    </div>
  );
}
