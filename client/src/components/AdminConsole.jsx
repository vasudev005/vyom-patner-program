import { useState } from 'react';

const adminNavItems = [
  { id: 'a-overview', icon: 'layout-dashboard', label: 'Overview' },
  { id: 'a-apps', icon: 'clipboard-check', label: 'Applications', badge: { text: '12', type: 'count' } },
  { id: 'a-partners', icon: 'users', label: 'Partners' },
  { id: 'a-commission', icon: 'wallet', label: 'Commissions' },
  { id: 'a-analytics', icon: 'bar-chart-3', label: 'Analytics' },
  { id: 'a-settings', icon: 'settings', label: 'Settings' },
];

function LucideIcon({ name }) {
  const icons = {
    'layout-dashboard': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
    'clipboard-check': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><polyline points="9 12 12 15 15 9"></polyline></svg>,
    'users': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
    'wallet': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3V7z"></path><path d="M3 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"></path><circle cx="18" cy="12" r="2"></circle></svg>,
    'bar-chart-3': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 3v18h18"></path><rect x="7" y="10" width="3" height="8"></rect><rect x="15" y="4" width="3" height="14"></rect></svg>,
    'settings': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3"></circle><path d="M12 1v6m0 6v6"></path><path d="M4.22 4.22l4.24 4.24m2.12 2.12l4.24 4.24"></path><path d="M1 12h6m6 0h6"></path><path d="M4.22 19.78l4.24-4.24m2.12-2.12l4.24-4.24"></path></svg>,
    'sparkles': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9.26 9a2 2 0 0 0-1.35 2.74l.5 1.5a2 2 0 0 0 2.74 1.35l1.5-.5a2 2 0 0 0 1.35-2.74l-.5-1.5a2 2 0 0 0-2.74-1.35l-1.5.5z"></path><path d="M16 3l-2 3.5"></path><path d="M21 8l-3.5-2"></path><path d="M3 21l3.5-2"></path><path d="M8 3l2 3.5"></path></svg>,
    'search': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>,
    'chevron-right': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="9 18 15 12 9 6"></polyline></svg>,
    'check': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg>,
    'x': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
    'bell': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>,
    'chevron-up': <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="18 15 12 9 6 15"></polyline></svg>,
  };
  return icons[name] || null;
}

export default function AdminConsole() {
  const [activeView, setActiveView] = useState('a-overview');

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sb-logo">
          <div className="brand-mark">
            <LucideIcon name="sparkles" />
          </div>
          <div className="brand-name">
            <b>VyomOne</b>
            <span>ADMIN CONSOLE</span>
          </div>
        </div>

        <div className="sb-nav">
          {adminNavItems.map(item => (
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
        </div>

        <div className="sb-foot">
          <div className="uprof">
            <div className="uav">AD</div>
            <div className="uinfo">
              <b>Admin User</b>
              <span><span className="dot" style={{ background: 'var(--green)' }}></span> VyomOne · Admin</span>
            </div>
            <LucideIcon name="chevron-up" />
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="crumb">
            <span>Admin Console</span>
            <LucideIcon name="chevron-right" />
            <b>{adminNavItems.find(i => i.id === activeView)?.label || 'Overview'}</b>
          </div>
          <div className="topsearch">
            <LucideIcon name="search" />
            <input placeholder="Search partners, applications…" />
          </div>
          <div className="top-actions">
            <button className="ibtn">
              <LucideIcon name="bell" />
              <span className="badge-dot"></span>
            </button>
          </div>
        </div>

        {/* Overview View */}
        {activeView === 'a-overview' && (
          <section className="view active">
            <div className="page">
              <div className="page-head">
                <div>
                  <h1>Partner Program Overview</h1>
                  <div className="ph-sub">Real-time metrics and partner management dashboard.</div>
                </div>
              </div>

              <div className="stats">
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(99,102,241,.16)' }}>
                    <LucideIcon name="users" />
                  </div>
                  <div className="sval">338</div>
                  <div className="slab">Active partners</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +24 this month
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(6,182,212,.16)' }}>
                    <LucideIcon name="clipboard-check" />
                  </div>
                  <div className="sval">₹82Cr</div>
                  <div className="slab">Total pipeline</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +12%
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(16,185,129,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  <div className="sval">₹28Cr</div>
                  <div className="slab">Closed revenue</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    +8%
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(245,158,11,.16)' }}>
                    <LucideIcon name="wallet" />
                  </div>
                  <div className="sval">₹4.2Cr</div>
                  <div className="slab">Commission paid</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 17"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                    ₹1.8Cr pending
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(236,72,153,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"></path></svg>
                  </div>
                  <div className="sval">92%</div>
                  <div className="slab">Satisfaction</div>
                  <div className="schg" style={{ color: 'var(--tx3)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Stable
                  </div>
                </div>
                <div className="stat">
                  <div className="sic" style={{ background: 'rgba(244,194,75,.16)' }}>
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>
                  </div>
                  <div className="sval">12</div>
                  <div className="slab">Pending applications</div>
                  <div className="schg up">
                    <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                    Review needed
                  </div>
                </div>
              </div>

              <div className="cols">
                <div>
                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <LucideIcon name="clipboard-check" />
                        Pending applications
                      </h3>
                      <span className="pill p-amber">12 new</span>
                    </div>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th>Company</th>
                          <th>Type</th>
                          <th>Score</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><b>Meridian GTM Partners</b></td>
                          <td><span className="pill p-indigo">Implementation</span></td>
                          <td><b>82</b></td>
                          <td>
                            <button className="btn btn-sm" style={{ marginRight: '4px' }}>
                              <LucideIcon name="check" />
                              Approve
                            </button>
                            <button className="btn btn-sm">
                              <LucideIcon name="x" />
                              Reject
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td><b>Cloudroot SaaS</b></td>
                          <td><span className="pill p-purple">Channel</span></td>
                          <td><b>76</b></td>
                          <td>
                            <button className="btn btn-sm" style={{ marginRight: '4px' }}>
                              <LucideIcon name="check" />
                              Approve
                            </button>
                            <button className="btn btn-sm">
                              <LucideIcon name="x" />
                              Reject
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div>
                  <div className="panel">
                    <div className="panel-head">
                      <h3>
                        <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"></path></svg>
                        Partner distribution
                      </h3>
                    </div>
                    <div className="panel-body">
                      <div style={{ marginBottom: '18px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '8px' }}>
                          <span className="sec">Bronze tier</span>
                          <b>45 partners</b>
                        </div>
                        <div className="pbar"><i style={{ width: '30%', background: 'rgba(208,139,91,.8)' }}></i></div>
                      </div>
                      <div style={{ marginBottom: '18px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '8px' }}>
                          <span className="sec">Silver tier</span>
                          <b>128 partners</b>
                        </div>
                        <div className="pbar"><i style={{ width: '60%', background: 'rgba(199,206,216,.8)' }}></i></div>
                      </div>
                      <div style={{ marginBottom: '18px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '8px' }}>
                          <span className="sec">Gold tier</span>
                          <b>108 partners</b>
                        </div>
                        <div className="pbar"><i style={{ width: '50%', background: 'rgba(244,194,75,.8)' }}></i></div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '8px' }}>
                          <span className="sec">Platinum tier</span>
                          <b>57 partners</b>
                        </div>
                        <div className="pbar"><i style={{ width: '25%', background: 'linear-gradient(90deg,rgba(125,211,252,.8),rgba(167,139,250,.8))' }}></i></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Placeholder for other views */}
        {activeView !== 'a-overview' && (
          <section className="view active">
            <div className="page">
              <div className="page-head">
                <div>
                  <h1>{adminNavItems.find(i => i.id === activeView)?.label || 'View'}</h1>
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
