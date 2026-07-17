export default function MoatSection() {
  return (
    <section className="sec-block">
      <div className="wrap">
        <div className="india">
          <div>
            <div className="kicker i" style={{ marginBottom: '14px' }}>India-first, globally ready</div>
            <h3>A moat your global competitors can't easily copy</h3>
            <p>VyomOne is built for how revenue actually runs in India — then extended to the US and MENA. Sell into markets where localization is the deal-breaker.</p>
            <div className="india-tags">
              <span className="pill p-cyan">₹ / INR native</span>
              <span className="pill p-cyan">GST-ready invoicing</span>
              <span className="pill p-cyan">WhatsApp Business API</span>
              <span className="pill p-cyan">UPI payouts</span>
              <span className="pill p-cyan">Regional languages</span>
            </div>
          </div>
          <div className="india-feat">
            <div className="ifeat">
              <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 9h12M6 9a6 6 0 0 0 0 12h12a6 6 0 0 0 0-12"></path>
                <circle cx="9" cy="15" r="1"></circle>
                <circle cx="15" cy="15" r="1"></circle>
              </svg>
              <div>
                <b>Sell &amp; get paid in ₹</b>
                <span>GST-compliant deal registration, invoicing, and RazorpayX / UPI commission payouts.</span>
              </div>
            </div>
            <div className="ifeat">
              <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <div>
                <b>WhatsApp-native engagement</b>
                <span>Position outreach and nudges on the channel Indian buyers actually respond to.</span>
              </div>
            </div>
            <div className="ifeat">
              <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 6v6l4 2"></path>
              </svg>
              <div>
                <b>MENA &amp; US expansion built in</b>
                <span>Multi-currency, multi-region playbooks so one partnership scales across borders.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
