import React, { useState, useEffect } from 'react';
import { LogOut, Download, Shield, ShoppingBag, Package } from 'lucide-react';
import { apiFetch, formatDate } from '../api.js';

export default function AccountPage({ account, accountLoaded = true, navigate, onLogout }) {
  const user = account?.user;
  const [adminOverview, setAdminOverview] = useState(null);

  useEffect(() => {
    if (accountLoaded && !user) {
      navigate('/login?returnTo=/account', { replace: true });
    }
  }, [accountLoaded, user, navigate]);

  useEffect(() => {
    if (user?.isAdmin) {
      apiFetch('/api/admin/overview').then(setAdminOverview).catch(() => {});
    }
  }, [user?.isAdmin]);

  if (!accountLoaded) {
    return (
      <section className="section fade-in">
        <div className="container" style={{ maxWidth: 640, textAlign: 'center', color: 'var(--text-dim)' }}>
          Verifying your session…
        </div>
      </section>
    );
  }

  if (!user) {
    return null;
  }

  const entitlements = account.entitlements || [];
  const orders = account.orders || [];
  const downloads = account.downloads || [];

  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 940 }}>
        <div className="glass-card glass-card-highlight" style={{ padding: '26px 28px', marginBottom: 22, display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="" style={{ width: 54, height: 54, borderRadius: '50%', border: '2px solid rgba(56,232,255,0.5)' }} />
            ) : (
              <div className="dl-app-icon" style={{ borderRadius: '50%' }}>
                {(user.name || user.email).slice(0, 1).toUpperCase()}
              </div>
            )}
            <div>
              <h1 style={{ fontSize: '1.5rem' }}>{user.name || 'ONTIC PRIOR Account'}</h1>
              <div style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{user.email}</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn-primary" onClick={() => navigate('/download')}>
              <Download size={16} /> Download Center
            </button>
            <button type="button" className="btn-ghost" onClick={onLogout}>
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>

        {/* Purchases / Entitlements */}
        <div className="glass-card" style={{ padding: '24px 26px', marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <ShoppingBag size={19} color="#38e8ff" />
            <h2 style={{ fontSize: '1.2rem' }}>Your Purchases</h2>
          </div>
          {entitlements.length === 0 ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <span style={{ color: 'var(--text-dim)' }}>You have not purchased ONTIC PRIOR yet.</span>
              <button type="button" className="btn-primary" onClick={() => navigate('/purchase')}>
                Buy Android — ₹399
              </button>
            </div>
          ) : (
            entitlements.map((e) => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(56,189,248,0.1)', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong>{e.productName}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
                    One-time purchase · ₹{e.priceInr} · Unlocked {formatDate(e.grantedAt)}
                  </div>
                </div>
                <span className="status-badge badge-purchased">Purchased</span>
              </div>
            ))
          )}
        </div>

        {/* Orders & Downloads */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          <div className="glass-card" style={{ padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Package size={18} color="#38e8ff" />
              <h3 style={{ fontSize: '1.08rem' }}>Order History</h3>
            </div>
            {orders.length === 0 ? (
              <p style={{ color: 'var(--text-dim)', margin: 0, fontSize: '0.9rem' }}>No orders yet.</p>
            ) : (
              orders.map((o) => (
                <div key={o.id} style={{ padding: '9px 0', borderBottom: '1px solid rgba(56,189,248,0.1)', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>{o.product_id.toUpperCase()} · ₹{Math.round(o.amount_paise / 100)}</strong>
                    <span style={{ color: o.status === 'paid' ? 'var(--ok)' : 'var(--text-dim)' }}>{o.status}</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>{formatDate(o.created_at)}</div>
                </div>
              ))
            )}
          </div>

          <div className="glass-card" style={{ padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Download size={18} color="#38e8ff" />
              <h3 style={{ fontSize: '1.08rem' }}>Download History</h3>
            </div>
            {downloads.length === 0 ? (
              <p style={{ color: 'var(--text-dim)', margin: 0, fontSize: '0.9rem' }}>No downloads recorded yet.</p>
            ) : (
              downloads.map((d) => (
                <div key={d.id} style={{ padding: '9px 0', borderBottom: '1px solid rgba(56,189,248,0.1)', fontSize: '0.85rem' }}>
                  <div><strong>v{d.version_name}</strong> ({d.product_id})</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>{formatDate(d.downloaded_at)}</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Protected Admin Foundation (visible only to server-verified ADMIN_EMAILS) */}
        {adminOverview && (
          <div className="glass-card" style={{ padding: '24px 26px', marginTop: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Shield size={19} color="#34d399" />
              <h2 style={{ fontSize: '1.15rem' }}>Admin Release &amp; Store Overview</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12, fontSize: '0.88rem' }}>
              <div><strong>{adminOverview.counts.users}</strong> <span style={{ color: 'var(--text-dim)' }}>Users</span></div>
              <div><strong>{adminOverview.counts.paidOrders}</strong> <span style={{ color: 'var(--text-dim)' }}>Paid Orders</span></div>
              <div><strong>{adminOverview.counts.entitlements}</strong> <span style={{ color: 'var(--text-dim)' }}>Entitlements</span></div>
              <div><strong>{adminOverview.counts.downloads}</strong> <span style={{ color: 'var(--text-dim)' }}>Downloads</span></div>
              <div><strong>{adminOverview.counts.openTickets}</strong> <span style={{ color: 'var(--text-dim)' }}>Open Tickets</span></div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
