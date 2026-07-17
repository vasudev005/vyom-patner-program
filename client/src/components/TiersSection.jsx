const tiers = [
  {
    name: 'Bronze',
    badge: 'BRONZE',
    commission: '5–8%',
    req: 'Entry tier',
    features: ['Deal registration', 'Basic support', 'Monthly payouts'],
  },
  {
    name: 'Silver',
    badge: 'SILVER',
    commission: '10–15%',
    req: '1+ certified specialist',
    features: ['Co-sell opportunities', 'Priority support', 'Weekly payouts', 'Marketing funds'],
  },
  {
    name: 'Gold',
    badge: 'GOLD',
    commission: '18–25%',
    req: '2+ specialists, ₹1Cr+ pipeline',
    features: ['Dedicated account manager', 'Custom integrations', 'Bi-weekly payouts', 'Expanded MDF'],
    featured: true,
  },
  {
    name: 'Platinum',
    badge: 'PLATINUM',
    commission: '28–30%',
    req: '3+ specialists, ₹2.5Cr+ pipeline',
    features: ['Executive partnership', 'Custom SLAs', 'Weekly payouts', 'Strategic co-marketing'],
  },
];

export default function TiersSection() {
  return (
    <section className="sec-block" id="tiers" style={{ background: 'rgba(255,255,255,.012)' }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="kicker i">Tiers &amp; commission</div>
          <h2>Earn more as you grow with us</h2>
          <p>Every tier is achievable and every reward is recurring. Progress by certification, registered pipeline, and closed revenue.</p>
        </div>
        <div className="tiers-grid">
          {tiers.map((tier, idx) => (
            <div key={idx} className={`tier-card ${tier.featured ? 'feature' : ''}`}>
              {tier.featured && (
                <div className="ribbon">
                  <span className="pill p-amber">Featured</span>
                </div>
              )}
              <div className="tier-badge-lg" style={{
                background: tier.badge === 'BRONZE' ? 'rgba(208,139,91,.14)' :
                           tier.badge === 'SILVER' ? 'rgba(199,206,216,.13)' :
                           tier.badge === 'GOLD' ? 'rgba(244,194,75,.14)' :
                           'linear-gradient(135deg,rgba(125,211,252,.16),rgba(167,139,250,.16))',
                color: tier.badge === 'BRONZE' ? '#E0A876' :
                       tier.badge === 'SILVER' ? '#D3D9E2' :
                       tier.badge === 'GOLD' ? '#F6CE64' :
                       '#B8C6FF',
              }}>
                <span className={`tier t-${tier.badge.toLowerCase()}`}>{tier.badge}</span>
              </div>
              <h4>{tier.name}</h4>
              <div className="commission-tag" style={{
                background: tier.badge === 'GOLD' ? 'linear-gradient(135deg,#F6CE64,#FCD34D)' : undefined,
                WebkitBackgroundClip: tier.badge === 'GOLD' ? 'text' : undefined,
                WebkitTextFillColor: tier.badge === 'GOLD' ? 'transparent' : undefined,
                backgroundClip: tier.badge === 'GOLD' ? 'text' : undefined,
              }}>
                {tier.commission}
              </div>
              <div className="req">{tier.req}</div>
              <ul>
                {tier.features.map((feature, fidx) => (
                  <li key={fidx}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
