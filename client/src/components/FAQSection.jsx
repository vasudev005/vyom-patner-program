import { useState } from 'react';

const faqItems = [
  {
    q: 'How long does the application process take?',
    a: 'Most applications are reviewed within 48 hours. You\'ll receive an email with the decision and next steps. If approved, you can start registering deals immediately.',
  },
  {
    q: 'Do I need to be certified to start earning commission?',
    a: 'No, you can register deals and earn commission from day one. However, certification unlocks higher commission tiers and co-sell opportunities.',
  },
  {
    q: 'What\'s the difference between deal protection and co-sell?',
    a: 'Deal protection means you own the deal and earn the full commission. Co-sell means VyomOne\'s team helps close the deal with you, and you share the commission.',
  },
  {
    q: 'Can I work with multiple partner types?',
    a: 'Yes, many partners combine implementation, reselling, and referrals. You can adjust your focus as your business grows.',
  },
  {
    q: 'How are commissions paid?',
    a: 'Commissions are paid monthly or bi-weekly depending on your tier. We support bank transfers, UPI, and RazorpayX payouts for Indian partners.',
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="sec-block" id="faq">
      <div className="wrap" style={{ maxWidth: '760px' }}>
        <div className="sec-head">
          <div className="kicker i">Questions</div>
          <h2>Everything you need to decide</h2>
        </div>
        <div id="faq-list">
          {faqItems.map((item, idx) => (
            <div
              key={idx}
              className={`faq-item ${openIdx === idx ? 'open' : ''}`}
              onClick={() => toggleFaq(idx)}
            >
              <div className="faq-q">
                <span>{item.q}</span>
                <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
              <div className="faq-a">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
