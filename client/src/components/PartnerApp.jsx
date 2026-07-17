import { useState } from 'react';

const navItems = [
  { id: 'p-dashboard', icon: 'layout-dashboard', label: 'Dashboard', group: 'main' },
  { id: 'p-deals', icon: 'clipboard-check', label: 'Deal registration', group: 'revenue', badge: { text: '2', type: 'count' } },
  { id: 'p-leads', icon: 'radar', label: 'Lead marketplace', group: 'revenue', badge: { text: '3', type: 'new' } },
  { id: 'p-commission', icon: 'wallet', label: 'Commission', group: 'revenue' },
  { id: 'p-analytics', icon: 'bar-chart-3', label: 'Performance', group: 'revenue' },
  { id: 'p-training', icon: 'graduation-cap', label: 'Training & certification', group: 'enablement' },
  { id: 'p-marketing', icon: 'megaphone', label: 'Marketing center', group: 'enablement' },
  { id: 'p-incentives', icon: 'trophy', label: 'Incentives', group: 'grow' },
  { id: 'p-mdf', icon: 'hand-coins', label: 'Marketing funds', group: 'grow' },
  { id: 'p-support', icon: 'life-buoy', label: 'Support', group: 'grow' },
];

function LucideIcon({ name }) {
  const icons = {
    'layout-dashboard': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
    'clipboard-check': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><polyline points="9 12 12 15 15 9"></polyline></svg>,
    'radar': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="1"></circle><path d="M12 8v-1"></path><path d="M4.22 4.22l-.707.707"></path><path d="M3 12h-1"></path><path d="M4.22 19.78l-.707-.707"></path><path d="M12 20v1"></path><path d="M19.78 19.78l.707-.707"></path><path d="M21 12h1"></path><path d="M19.78 4.22l.707.707"></path><circle cx="12" cy="12" r="9"></circle></svg>,
    'wallet': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3V7z"></path><path d="M3 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"></path><circle cx="18" cy="12" r="2"></circle></svg>,
    'bar-chart-3': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 3v18h18"></path><rect x="7" y="10" width="3" height="8"></rect><rect x="15" y="4" width="3" height="14"></rect></svg>,
    'graduation-cap': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 10v6m0 0l-8.97 4.97a1.694 1.694 0 0 1-2.06 0L2 16m20-6l-8.97-4.97a1.694 1.694 0 0 0-2.06 0L2 10m20 0v6"></path></svg>,
    'megaphone': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 14c0 1.1.9 2 2 2h12"></path><path d="M6 4c0-1.1.9-2 2-2h0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V4z"></path><path d="M6 7h12v10H6z"></path></svg>,
    'trophy': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 9H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-12a2 2 0 0 0-2-2h-2"></path><path d="M6 5h12"></path><path d="M9 1h6v4H9z"></path></svg>,
    'hand-coins': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M11 15H7a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4c2-1 3-4 3-7 0-3-1-6-3-7"></path><circle cx="7" cy="18" r="1"></circle><circle cx="17" cy="18" r="1"></circle></svg>,
    'life-buoy': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="1"></circle><path d="M12 8v-2"></path><path d="M4.22 4.22l1.414 1.414"></path><path d="M8 4h2"></path><path d="M19.78 4.22l-1.414 1.414"></path><path d="M20 8v2"></path><path d="M19.78 19.78l-1.414-1.414"></path><path d="M16 20h-2"></path><path d="M4.22 19.78l1.414-1.414"></path><path d="M4 16v-2"></path><circle cx="12" cy="12" r="9"></circle></svg>,
    'bot': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="8" y="8" width="8" height="8" rx="1"></rect><circle cx="10" cy="10" r="1"></circle><circle cx="14" cy="10" r="1"></circle><path d="M10 14h4"></path></svg>,
    'bell': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>,
    'plus': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
    'sparkles': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9.26 9a2 2 0 0 0-1.35 2.74l.5 1.5a2 2 0 0 0 2.74 1.35l1.5-.5a2 2 0 0 0 1.35-2.74l-.5-1.5a2 2 0 0 0-2.74-1.35l-1.5.5z"></path><path d="M16 3l-2 3.5"></path><path d="M21 8l-3.5-2"></path><path d="M3 21l3.5-2"></path><path d="M8 3l2 3.5"></path></svg>,
    'search': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>,
    'chevron-right': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="9 18 15 12 9 6"></polyline></svg>,
  };
  return icons[name] || null;
}

export default function PartnerApp() {
  const [activeView, setActiveView] = useState('p-dashboard');

  const groups = {
    main: [],
    revenue: [],
    enablement: [],
    grow: [],
  };

  navItems.forEach(item => {
    if (item.group === 'main') groups.main.push(item);
    else if (item.group === 'revenue') groups.revenue.push(item);
    else if (item.group === 'enablement') groups.enablement.push(item);
    else if (item.group === 'grow') groups.grow.push(item);
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sb-logo">
          <div className="brand-mark">
            <LucideIcon name="sparkles" />
          </div>
          <div className="brand-name">
            <b>VyomOne</b>
            <span>PARTNER PORTAL</span>
          </div>
        </div>

        <div className="coworker-btn" onClick={() => setActiveView('p-coworker')}>
          <div className="cw-ic">
            <LucideIcon name="bot" />
          </div>
          <div className="cw-txt">
            <b>Partner Co-Worker</b>
            <span>Your AI deal assistant</span>
          </div>
        </div>

        <div className="sb-nav">
          {groups.main.map(item => (
            <div key={item.id} className={`nav-i ${activeView === item.id ? 'active' : ''}`} onClick={() => setActiveView(item.id)}>
              <LucideIcon name={item.icon} />
              <span>{item.label}</span>
            </div>
          ))}

          <div className="sb-group">Revenue</div>
          {groups.revenue.map(item => (
            <div key={item.id} className={`nav-i ${activeView === item.id ? 'active' : ''}`} onClick={() => setActiveView(item.id)}>
              <LucideIcon name={item.icon} />
              <span>{item.label}</span>
              {item.badge && (
                <span className={`nav-badge ${item.badge.type === 'count' ? 'nb-count' : 'nb-new'}`}>
                  {item.badge.text}
                </span>
              )}
            </div>
          ))}

          <div className="sb-group">Enablement</div>
          {groups.enablement.map(item => (
            <div key={item.id} className={`nav-i ${activeView === item.id ? 'active' : ''}`} onClick={() => setActiveView(item.id)}>
              <LucideIcon name={item.icon} />
              <span>{item.label}</span>
            </div>
          ))}

          <div className="sb-group">Grow</div>
          {groups.grow.map(item => (
            <div key={item.id} className={`nav-i ${activeView === item.id ? 'active' : ''}`} onClick={() => setActiveView(item.id)}>
              <LucideIcon name={item.icon} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="sb-foot">
          <div className="uprof">
            <div className="uav">AR</div>
            <div className="uinfo">
              <b>Ananya Rao</b>
              <span><span className="dot" style={{ background: 'var(--green)' }}></span> Meridian GTM · Gold</span>
            </div>
            <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ color: 'var(--tx3)', width: '16px' }}>
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="crumb">
            <span>Partner Portal</span>
            <LucideIcon name="chevron-right" />
            <b id="p-crumb">{navItems.find(i => i.id === activeView)?.label || 'Dashboard'}</b>
          </div>
          <div className="topsearch">
            <LucideIcon name="search" />
            <input placeholder="Search deals, leads, assets…" />
          </div>
          <div className="top-actions">
            <button className="ibtn" onClick={() => setActiveView('p-coworker')}>
              <LucideIcon name="sparkles" />
            </button>
            <button className="ibtn">
              <LucideIcon name="bell" />
              <span className="badge-dot"></span>
            </button>
            <button className="btn btn-primary btn-sm">
              <LucideIcon name="plus" />
              Register deal
            </button>
          </div>
        </div>

        {/* Dashboard View */}
        {activeView === 'p-dashboard' && (
          <section className="view active">
            <div className="page">
              <div className="page-head">
                <div>
                  <h1>Good morning, Ananya <span style={{ fontSize: '22px' }}>👋</span></h1>
                  <div className="ph-sub">Here's what your AI Partner Co-Worker recommends across your VyomOne book of business.</div>
                </div>
                <div className="ph-actions">
                  <button className="btn btn-sm" onClick={() => setActiveView('p-leads')}>
                    <LucideIcon name="radar" />
                    3 new leads
                  </button>
                  <button className="btn btn-primary btn-sm">
                    <LucideIcon name="plus" />
                    Register deal
                  </button>
                </div>
              </div>

              <div className="stats">
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(99,102,241,.16)' }}>
                    <LucideIcon name="clipboard-check" />
                  </div>
                  <div className="sval">14</div>
                  <div className="slab">Registered deals</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +3 this month
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(6,182,212,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 9h12M6 9a6 6 0 0 0 0 12h12a6 6 0 0 0 0-12"></path></svg>
                  </div>
                  <div className="sval">₹3.2Cr</div>
                  <div className="slab">Open pipeline</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +18%
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(16,185,129,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  <div className="sval">6</div>
                  <div className="slab">Deals won (YTD)</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +2
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(245,158,11,.16)' }}>
                    <LucideIcon name="wallet" />
                  </div>
                  <div className="sval">₹18.4L</div>
                  <div className="slab">Commission earned</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    ₹4.2L pending
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(236,72,153,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                  </div>
                  <div className="sval">9</div>
                  <div className="slab">Active customers</div>
                  <div className="schg" style={{ color: 'var(--tx3)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Stable
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(244,194,75,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="7"></circle><polyline points="8 14 12 17 16 14"></polyline><line x1="12" y1="17" x2="12" y2="23"></line><line x1="9" y1="23" x2="15" y2="23"></line></svg>
                  </div>
                  <div className="sval">Gold</div>
                  <div className="slab">Partner tier</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                    78% to Platinum
                  </div>
                </div>
              </div>

              <div className="cols">
                <div>
                  <div className="panel" style={{ marginBottom: '16px' }}>
                    <div className="panel-head">
                      <h3>
                        <LucideIcon name="clipboard-check" />
                        Active deals
                      </h3>
                      <span className="link-btn" onClick={() => setActiveView('p-deals')}>
                        View all
                        <LucideIcon name="chevron-right" />
                      </span>
                    </div>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Value</th>
                          <th>Stage</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="co">
                              <div className="co-logo" style={{ background: 'rgba(99,102,241,.2)', color: '#A5B4FC' }}>Z</div>
                              <div><b>Zenpay Fintech</b><br /><small>Mumbai · 200–500</small></div>
                            </div>
                          </td>
                          <td className="amt">₹42L</td>
                          <td><span className="pill p-amber"><span className="dot" style={{ background: 'var(--amber)' }}></span> Convert</span></td>
                          <td><span className="pill p-green">Protected</span></td>
                        </tr>
                        <tr>
                          <td>
                            <div className="co">
                              <div className="co-logo" style={{ background: 'rgba(6,182,212,.2)', color: '#67E8F9' }}>N</div>
                              <div><b>Nexa Retail</b><br /><small>Delhi · 500+</small></div>
                            </div>
                          </td>
                          <td className="amt">₹1.1Cr</td>
                          <td><span className="pill p-green"><span className="dot" style={{ background: 'var(--green)' }}></span> Engage</span></td>
                          <td><span className="pill p-green">Approved</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="7"></circle><polyline points="8 14 12 17 16 14"></polyline><line x1="12" y1="17" x2="12" y2="23"></line><line x1="9" y1="23" x2="15" y2="23"></line></svg>
                        Path to Platinum
                      </h3>
                      <span className="pill p-gray">78% complete</span>
                    </div>
                    <div className="panel-body">
                      <div style={{ marginBottom: '18px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '8px' }}>
                          <span className="sec">Certified specialists</span>
                          <b>3 / 4</b>
                        </div>
                        <div className="pbar"><i style={{ width: '75%', background: 'linear-gradient(90deg,var(--indigo),var(--purple))' }}></i></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Placeholder for other views */}
        {activeView !== 'p-dashboard' && (
          <section className="view active">
            <div className="page">
              <div className="page-head">
                <div>
                  <h1>{navItems.find(i => i.id === activeView)?.label || 'View'}</h1>
                  <div className="ph-sub">Coming soon...</div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
