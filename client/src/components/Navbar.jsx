export default function Navbar({ onNavClick, onBecome, onLogin }) {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="pub-nav">
      <div className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <div className="brand-mark">
          <svg className="lucide" data-lucide="sparkles" viewBox="0 0 24 24" fill="none" stroke="currentColor">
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

      <div className="pub-links">
        <a onClick={() => scrollToSection('types')}>Partner types</a>
        <a onClick={() => scrollToSection('benefits')}>Benefits</a>
        <a onClick={() => scrollToSection('tiers')}>Tiers &amp; commission</a>
        <a onClick={() => scrollToSection('directory')}>Directory</a>
        <a onClick={() => scrollToSection('faq')}>FAQ</a>
      </div>

      <div className="pub-nav-cta">
        <button className="btn btn-sm" onClick={onLogin}>
  Partner login
</button>
        <button className="btn btn-primary btn-sm" onClick={onBecome}>
          Become a partner
        </button>
      </div>
    </nav>
  );
}
