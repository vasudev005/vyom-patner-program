export default function FinalCTA({ onBecome }) {
  return (
    <section className="wrap" style={{ paddingBottom: '0' }}>
      <div className="final-cta">
        <div className="kicker i" style={{ marginBottom: '14px', display: 'inline-block' }}>Ready when you are</div>
        <h2>Turn your revenue expertise into recurring income</h2>
        <p>Apply in under 10 minutes. Get certified for free. Register your first deal this week.</p>
        <button className="btn btn-primary" onClick={onBecome}>
          <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4.75 7.75C4.75 4.82 6.82 2.75 9.75 2.75h4.5c2.93 0 5 2.07 5 5v8.5c0 2.93-2.07 5-5 5h-4.5c-2.93 0-5-2.07-5-5v-8.5z"></path>
            <path d="M9.75 2.75v5"></path>
            <path d="M14.25 2.75v5"></path>
            <path d="M9.75 17.75v4.5"></path>
            <path d="M14.25 17.75v4.5"></path>
          </svg>
          Become a VyomOne partner
        </button>
      </div>
    </section>
  );
}
