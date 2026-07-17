const benefits = [
  { title: 'Co-sell with our team', desc: 'Access VyomOne\'s sales team for enterprise deals' },
  { title: 'Your own AI Co-Worker', desc: 'Get an AI assistant to manage your deals' },
  { title: 'Recurring commission', desc: 'Earn up to 30% recurring revenue' },
  { title: 'Deal protection', desc: 'Protected deals are yours to close' },
  { title: 'Free certification', desc: 'Get certified at no cost' },
  { title: 'Marketing funds (MDF)', desc: 'Co-marketing budget for your campaigns' },
];

const colorMap = {
  0: 'rgba(99,102,241,.16)',
  1: 'rgba(139,92,246,.16)',
  2: 'rgba(16,185,129,.16)',
  3: 'rgba(245,158,11,.16)',
  4: 'rgba(6,182,212,.16)',
  5: 'rgba(236,72,153,.16)',
};

const colorTextMap = {
  0: '#A5B4FC',
  1: '#C4B5FD',
  2: '#6EE7B7',
  3: '#FCD34D',
  4: '#67E8F9',
  5: '#F9A8D4',
};

const iconNames = ['handshake', 'bot', 'trending-up', 'shield-check', 'certificate', 'hand-coins'];

function LucideIcon({ name }) {
  const icons = {
    handshake: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M11 21l-7-7"></path><path d="M3 11V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4"></path></svg>,
    bot: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="8" y="8" width="8" height="8" rx="1"></rect><circle cx="10" cy="10" r="1"></circle><circle cx="14" cy="10" r="1"></circle><path d="M10 14h4"></path></svg>,
    'trending-up': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>,
    'shield-check': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 12 15 15 9"></polyline></svg>,
    certificate: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="7"></circle><polyline points="8 14 12 17 16 14"></polyline><line x1="12" y1="17" x2="12" y2="23"></line><line x1="9" y1="23" x2="15" y2="23"></line></svg>,
    'hand-coins': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M11 15H7a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4c2-1 3-4 3-7 0-3-1-6-3-7"></path><circle cx="7" cy="18" r="1"></circle><circle cx="17" cy="18" r="1"></circle></svg>,
  };
  return icons[name] || null;
}

export default function BenefitsSection() {
  return (
    <section className="sec-block" id="benefits" style={{ background: 'rgba(255,255,255,.012)' }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="kicker i">Why partner with VyomOne</div>
          <h2>Built to make your team the revenue expert</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="benefit">
              <div className="bic" style={{ background: colorMap[idx] }}>
                <span style={{ color: colorTextMap[idx] }}>
                  <LucideIcon name={iconNames[idx]} />
                </span>
              </div>
              <h4>{benefit.title}</h4>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
