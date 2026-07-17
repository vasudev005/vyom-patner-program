const partnerDirectory = [
  { name: 'Meridian GTM', location: 'Mumbai · India', tier: 'Gold', color: 'rgba(99,102,241,.2)', textColor: '#A5B4FC', letter: 'M' },
  { name: 'Cloudroot SaaS', location: 'Bengaluru · India', tier: 'Silver', color: 'rgba(139,92,246,.2)', textColor: '#C4B5FD', letter: 'C' },
  { name: 'Finvolve Capital', location: 'Delhi · India', tier: 'Gold', color: 'rgba(6,182,212,.2)', textColor: '#67E8F9', letter: 'F' },
  { name: 'Nexa Consulting', location: 'Singapore · APAC', tier: 'Silver', color: 'rgba(245,158,11,.2)', textColor: '#FCD34D', letter: 'N' },
];

export default function DirectoryCTA() {
  return (
    <section className="sec-block" id="directory" style={{ background: 'rgba(255,255,255,.012)' }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="kicker i">Partner directory</div>
          <h2>Certified partners, ready to deliver</h2>
          <p>Customers find implementation and consulting partners here — filtered by region, industry, expertise, and certification level.</p>
        </div>
        <div className="dir-grid">
          {partnerDirectory.map((partner, idx) => (
            <div key={idx} className="dir-card">
              <div className="dir-logo" style={{ background: partner.color, color: partner.textColor }}>
                {partner.letter}
              </div>
              <h4>{partner.name}</h4>
              <div className="loc">
                <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {partner.location}
              </div>
              <span className={`tier t-${partner.tier.toLowerCase()}`}>{partner.tier}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '26px' }}>
          <button className="btn">
            <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            Browse full directory
          </button>
        </div>
      </div>
    </section>
  );
}
