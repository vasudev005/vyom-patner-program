const partnerTypes = [
  { title: 'Implementation Partners', desc: 'Deploy VyomOne for enterprise customers' },
  { title: 'Channel & Resellers', desc: 'Resell VyomOne as part of your platform' },
  { title: 'Referral Partners', desc: 'Earn recurring commission on referrals' },
  { title: 'Technology Partners', desc: 'Integrate with VyomOne\'s API' },
  { title: 'System Integrators', desc: 'Build custom solutions on our platform' },
  { title: 'Marketing Agencies', desc: 'Help customers maximize ROI' },
  { title: 'Sales & AI Consultants', desc: 'Advise on revenue strategy' },
  { title: 'Enterprise Consulting', desc: 'Large-scale implementations' },
  { title: 'Certified Experts', desc: 'Become a VyomOne specialist' },
];

const iconMap = {
  0: 'briefcase',
  1: 'shopping-cart',
  2: 'hand-shake',
  3: 'plug',
  4: 'wrench',
  5: 'megaphone',
  6: 'trending-up',
  7: 'building-2',
  8: 'award',
};

function LucideIcon({ name }) {
  const icons = {
    briefcase: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 7v-2a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path></svg>,
    'shopping-cart': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>,
    'hand-shake': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M11 21l-7-7"></path><path d="M3 11V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4"></path></svg>,
    plug: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="13" r="1"></circle><path d="M12 17v4"></path><path d="M8 15h8"></path><path d="M17 12a5 5 0 0 0-10 0"></path><path d="M15.7 7.07A8 8 0 0 0 8.3 7.07"></path></svg>,
    wrench: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 1 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>,
    megaphone: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 14c0 1.1.9 2 2 2h12"></path><path d="M6 4c0-1.1.9-2 2-2h0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V4z"></path><path d="M6 7h12v10H6z"></path></svg>,
    'trending-up': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>,
    'building-2': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 21h18"></path><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path><rect x="6" y="8" width="2" height="2"></rect><rect x="10" y="8" width="2" height="2"></rect><rect x="14" y="8" width="2" height="2"></rect><rect x="6" y="12" width="2" height="2"></rect><rect x="10" y="12" width="2" height="2"></rect><rect x="14" y="12" width="2" height="2"></rect></svg>,
    award: <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="7"></circle><polyline points="8 14 12 17 16 14"></polyline><line x1="12" y1="17" x2="12" y2="23"></line><line x1="9" y1="23" x2="15" y2="23"></line></svg>,
  };
  return icons[name] || null;
}

export default function PartnerGrid() {
  return (
    <section className="sec-block" id="types">
      <div className="wrap">
        <div className="sec-head">
          <div className="kicker i">Who partners with us</div>
          <h2>Nine ways to build a revenue business on VyomOne</h2>
          <p>Whether you implement, refer, integrate, or resell — there's a lane built for how you already work with revenue teams.</p>
        </div>
        <div className="types-grid">
          {partnerTypes.map((type, idx) => (
            <div key={idx} className="type-card">
              <div className="type-ic">
                <LucideIcon name={iconMap[idx]} />
              </div>
              <h4>{type.title}</h4>
              <p>{type.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
