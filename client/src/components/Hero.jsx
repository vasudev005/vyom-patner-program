export default function Hero({ onApply, onExplore }) {
  return (
    <header className="hero">
      <div className="kicker i">Revenue Decision Intelligence · Partner Ecosystem</div>
      <h1>Grow revenue with the<br /><em>AI Sales Co-Worker</em></h1>
      <p>Implement, resell, and co-sell VyomOne's Decision OS. Register deals, earn recurring commission, and give every customer an AI co-worker that decides what to do next — not just what happened.</p>
      
      <div className="hero-cta">
        <button className="btn btn-primary" onClick={onApply}>
          <svg className="lucide" data-lucide="rocket" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4.75 7.75C4.75 4.82 6.82 2.75 9.75 2.75h4.5c2.93 0 5 2.07 5 5v8.5c0 2.93-2.07 5-5 5h-4.5c-2.93 0-5-2.07-5-5v-8.5z"></path>
            <path d="M9.75 2.75v5"></path>
            <path d="M14.25 2.75v5"></path>
            <path d="M9.75 17.75v4.5"></path>
            <path d="M14.25 17.75v4.5"></path>
          </svg>
          Apply to the program
        </button>
        <button className="btn" onClick={onExplore}>
          <svg className="lucide" data-lucide="layers" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polygon points="12 2 20 6 20 14 12 18 4 14 4 6 12 2"></polygon>
            <polyline points="12 18 20 14"></polyline>
            <polyline points="12 18 4 14"></polyline>
            <polyline points="12 14 20 10"></polyline>
            <polyline points="12 14 4 10"></polyline>
          </svg>
          Explore tiers &amp; commission
        </button>
      </div>

      <div className="hero-trust">
        <div className="trust-item">
          <div className="trust-num">338+</div>
          <div className="trust-lab">Partners across 3 regions</div>
        </div>
        <div className="trust-item">
          <div className="trust-num">30%</div>
          <div className="trust-lab">Recurring commission ceiling</div>
        </div>
        <div className="trust-item">
          <div className="trust-num">₹0</div>
          <div className="trust-lab">Cost to join &amp; get certified</div>
        </div>
        <div className="trust-item">
          <div className="trust-num">48h</div>
          <div className="trust-lab">Median application review</div>
        </div>
      </div>
    </header>
  );
}
