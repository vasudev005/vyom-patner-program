export default function Footer() {
  return (
    <footer className="pub-footer">
      <div className="foot-inner">
        <div className="brand">
          <div className="brand-mark">
            <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9.26 9a2 2 0 0 0-1.35 2.74l.5 1.5a2 2 0 0 0 2.74 1.35l1.5-.5a2 2 0 0 0 1.35-2.74l-.5-1.5a2 2 0 0 0-2.74-1.35l-1.5.5z"></path>
              <path d="M16 3l-2 3.5"></path>
              <path d="M21 8l-3.5-2"></path>
              <path d="M3 21l3.5-2"></path>
              <path d="M8 3l2 3.5"></path>
            </svg>
          </div>
          <div className="brand-name">
            <b>VyomOne</b>
            <span>PARTNER PROGRAM</span>
          </div>
        </div>
        <div className="foot-links">
          <a>Program terms</a>
          <a>Certification</a>
          <a>Deal protection</a>
          <a>Contact partner team</a>
        </div>
        <div className="muted">© 2026 VyomOne · Revenue Decision Intelligence</div>
      </div>
    </footer>
  );
}
