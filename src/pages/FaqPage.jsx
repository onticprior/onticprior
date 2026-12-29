import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content.js';

export default function FaqPage({ navigate }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="section fade-in">
      <div className="container" style={{ maxWidth: 860 }}>
        <div className="section-header">
          <div className="eyebrow-pill">Answers</div>
          <h1>Frequently Asked <span className="gradient-text">Questions</span></h1>
          <p>Straightforward answers about the ₹399 one-time Android purchase, Google login, payments, updates, and permissions.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQ_ITEMS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    color="#38e8ff"
                    style={{ flexShrink: 0, transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}
                  />
                </button>
                {open && <div className="faq-body">{item.a}</div>}
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <button type="button" className="btn-ghost" onClick={() => navigate('/support')}>
            Still have a question? Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
