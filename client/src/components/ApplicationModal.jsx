import { useState } from 'react';

export default function ApplicationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    company: '',
    partnerType: '',
    teamSize: '',
    contact: '',
    email: '',
    regions: { India: true, US: false, MENA: false, SEA: false, EU: false },
    expertise: { HubSpot: true, Salesforce: false, Gong: true, Outreach: false, Zoho: false },
    industries: { SaaS: true, Fintech: true, Hospitality: false, RealEstate: false, Mfg: false },
    customers: '',
    aiExp: '',
    website: '',
    linkedin: '',
    document: '',
    gst: '',
    agree1: true,
    agree2: true,
    agree3: false,
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleChipToggle = (category, key) => {
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: !prev[category][key],
      },
    }));
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else setStep(5); // success
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  const progressPercent = (step / 4) * 100;

  return (
    <div className={`reg-overlay ${isOpen ? 'active' : ''}`}>
      <div className="reg-modal" style={{ position: 'relative' }}>
        <button className="ibtn reg-close" onClick={handleClose}>
          <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="reg-head">
          <div className="kicker i">Partner application</div>
          <div className="reg-progress">
            <div className="reg-pbar"><i style={{ width: `${progressPercent}%` }}></i></div>
            <div className="reg-pbar"><i style={{ width: step > 1 ? '100%' : '0%' }}></i></div>
            <div className="reg-pbar"><i style={{ width: step > 2 ? '100%' : '0%' }}></i></div>
            <div className="reg-pbar"><i style={{ width: step > 3 ? '100%' : '0%' }}></i></div>
          </div>
          <div className="reg-steps-lab">
            <span className={`reg-slab ${step >= 1 ? 'on' : ''}`}>01 · Company</span>
            <span className={`reg-slab ${step >= 2 ? 'on' : ''}`}>02 · Expertise</span>
            <span className={`reg-slab ${step >= 3 ? 'on' : ''}`}>03 · Documents</span>
            <span className={`reg-slab ${step >= 4 ? 'on' : ''}`}>04 · Review</span>
          </div>
        </div>

        <div className="reg-body">
          {/* Step 1 */}
          {step === 1 && (
            <div className="reg-step active">
              <h3>Tell us about your company</h3>
              <p className="sub">The basics we need to set up your partner account.</p>
              <div className="field">
                <label className="field-label">Company name <span className="req-star">*</span></label>
                <input className="input" placeholder="e.g. Meridian GTM Partners" value={formData.company} onChange={(e) => handleInputChange('company', e.target.value)} />
              </div>
              <div className="field-row">
                <div className="field">
                  <label className="field-label">Partner type <span className="req-star">*</span></label>
                  <select className="select" value={formData.partnerType} onChange={(e) => handleInputChange('partnerType', e.target.value)}>
                    <option>Implementation Partner</option>
                    <option>Channel / Reseller</option>
                    <option>Referral Partner</option>
                    <option>System Integrator</option>
                    <option>Technology Partner</option>
                    <option>Marketing Agency</option>
                    <option>Sales / AI Consultant</option>
                    <option>Enterprise Consulting</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label">Team size <span className="req-star">*</span></label>
                  <select className="select" value={formData.teamSize} onChange={(e) => handleInputChange('teamSize', e.target.value)}>
                    <option>1–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>200+</option>
                  </select>
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label className="field-label">Primary contact <span className="req-star">*</span></label>
                  <input className="input" placeholder="Full name" value={formData.contact} onChange={(e) => handleInputChange('contact', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label">Work email <span className="req-star">*</span></label>
                  <input className="input" placeholder="name@company.com" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} />
                </div>
              </div>
              <div className="field">
                <label className="field-label">Regions served <span className="req-star">*</span></label>
                <div className="chip-select">
                  {Object.entries(formData.regions).map(([region, active]) => (
                    <div key={region} className={`chip ${active ? 'on' : ''}`} onClick={() => handleChipToggle('regions', region)}>
                      {region === 'India' ? 'India' : region === 'US' ? 'United States' : region === 'MENA' ? 'UAE / MENA' : region === 'SEA' ? 'Southeast Asia' : 'Europe'}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="reg-step active">
              <h3>Your expertise</h3>
              <p className="sub">Helps us score your application and match you to the right leads.</p>
              <div className="field">
                <label className="field-label">CRM / RevTech expertise <span className="req-star">*</span></label>
                <div className="chip-select">
                  {Object.entries(formData.expertise).map(([exp, active]) => (
                    <div key={exp} className={`chip ${active ? 'on' : ''}`} onClick={() => handleChipToggle('expertise', exp)}>
                      {exp === 'Gong' ? 'Gong / Clari' : exp === 'Outreach' ? 'Outreach / Salesloft' : exp}
                    </div>
                  ))}
                </div>
              </div>
              <div className="field">
                <label className="field-label">Industries you sell into</label>
                <div className="chip-select">
                  {Object.entries(formData.industries).map(([ind, active]) => (
                    <div key={ind} className={`chip ${active ? 'on' : ''}`} onClick={() => handleChipToggle('industries', ind)}>
                      {ind === 'SaaS' ? 'B2B SaaS' : ind === 'Mfg' ? 'Manufacturing' : ind === 'RealEstate' ? 'Real Estate' : ind}
                    </div>
                  ))}
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label className="field-label">Existing customers</label>
                  <input className="input" placeholder="Approx. number of active clients" value={formData.customers} onChange={(e) => handleInputChange('customers', e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label">Prior AI / GTM experience</label>
                  <select className="select" value={formData.aiExp} onChange={(e) => handleInputChange('aiExp', e.target.value)}>
                    <option>Actively deploying AI tools</option>
                    <option>Some experience</option>
                    <option>New to AI, strong GTM</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label className="field-label">Company website</label>
                <input className="input" placeholder="https://" value={formData.website} onChange={(e) => handleInputChange('website', e.target.value)} />
              </div>
              <div className="field">
                <label className="field-label">LinkedIn (company)</label>
                <input className="input" placeholder="https://linkedin.com/company/…" value={formData.linkedin} onChange={(e) => handleInputChange('linkedin', e.target.value)} />
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="reg-step active">
              <h3>Documents &amp; agreements</h3>
              <p className="sub">For KYC verification. Everything is encrypted and reviewed by our partner team only.</p>
              <div className="field">
                <label className="field-label">Company registration / incorporation</label>
                <div className="upload">
                  <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>Drop a file or click to upload</div>
                  <div className="muted" style={{ fontSize: '11.5px', marginTop: '3px' }}>PDF, PNG or JPG · up to 10MB</div>
                </div>
              </div>
              <div className="field">
                <label className="field-label">GST / Tax ID</label>
                <input className="input" placeholder="e.g. 29ABCDE1234F1Z5" value={formData.gst} onChange={(e) => handleInputChange('gst', e.target.value)} />
              </div>
              <div style={{ marginTop: '20px' }}>
                <div className={`check-row ${formData.agree1 ? 'on' : ''}`} onClick={() => handleInputChange('agree1', !formData.agree1)}>
                  <div className="cbox">
                    {formData.agree1 && <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                  </div>
                  <div className="ctxt">I accept the <b>Partner Program Agreement</b> and commission terms, including deal-protection rules.</div>
                </div>
                <div className={`check-row ${formData.agree2 ? 'on' : ''}`} onClick={() => handleInputChange('agree2', !formData.agree2)}>
                  <div className="cbox">
                    {formData.agree2 && <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                  </div>
                  <div className="ctxt">I agree to the <b>Mutual NDA</b> covering shared customer and product information.</div>
                </div>
                <div className={`check-row ${formData.agree3 ? 'on' : ''}`} onClick={() => handleInputChange('agree3', !formData.agree3)}>
                  <div className="cbox">
                    {formData.agree3 && <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                  </div>
                  <div className="ctxt">Send me enablement updates, campaign invites, and partner announcements.</div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="reg-step active">
              <h3>Review &amp; submit</h3>
              <p className="sub">Confirm your details. You can edit anything after approval.</p>
              <div style={{ marginBottom: '20px' }}>
                <div className="review-line"><span>Company</span><b>{formData.company || 'Meridian GTM Partners'}</b></div>
                <div className="review-line"><span>Partner type</span><b>{formData.partnerType || 'Implementation Partner'}</b></div>
                <div className="review-line"><span>Primary contact</span><b>{formData.contact || 'Ananya Rao'} · {formData.email || 'ananya@meridiangtm.com'}</b></div>
                <div className="review-line"><span>Regions</span><b>{Object.entries(formData.regions).filter(([, v]) => v).map(([k]) => k).join(', ') || 'India'}</b></div>
                <div className="review-line"><span>Expertise</span><b>{Object.entries(formData.expertise).filter(([, v]) => v).map(([k]) => k).join(' · ') || 'HubSpot · Gong/Clari'}</b></div>
                <div className="review-line"><span>Documents</span><b>Incorporation ✓ · GST ✓ · NDA ✓</b></div>
              </div>
              <div className="nudge" style={{ margin: '0' }}>
                <div className="nudge-ic">
                  <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M9.26 9a2 2 0 0 0-1.35 2.74l.5 1.5a2 2 0 0 0 2.74 1.35l1.5-.5a2 2 0 0 0 1.35-2.74l-.5-1.5a2 2 0 0 0-2.74-1.35l-1.5.5z"></path>
                    <path d="M16 3l-2 3.5"></path>
                    <path d="M21 8l-3.5-2"></path>
                    <path d="M3 21l3.5-2"></path>
                    <path d="M8 3l2 3.5"></path>
                  </svg>
                </div>
                <div className="nudge-txt">
                  <b>Estimated application score: 82 / 100 — strong</b>
                  <p style={{ margin: '0' }}>Based on CRM expertise, regional coverage, and industry fit, your application is likely to be approved at <b>Silver</b> or above.</p>
                </div>
              </div>
            </div>
          )}

          {/* Success */}
          {step === 5 && (
            <div className="reg-step active">
              <div className="reg-success">
                <div className="ok">
                  <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3>Application received</h3>
                <p className="sub" style={{ maxWidth: '420px', margin: '0 auto 20px' }}>Thanks, {formData.contact || 'Ananya'}. Your application is now in the VyomOne partner review queue. Median review time is under 48 hours — we'll email you at {formData.email || 'ananya@meridiangtm.com'}.</p>
                <button className="btn btn-primary" onClick={handleClose}>
                  <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                  Back to portal
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="reg-foot">
          <button className="btn" onClick={handlePrev} style={{ visibility: step === 1 || step === 5 ? 'hidden' : 'visible' }}>
            <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back
          </button>
          <button className="btn btn-primary" onClick={handleNext} style={{ visibility: step === 5 ? 'hidden' : 'visible' }}>
            {step === 4 ? 'Submit' : 'Continue'}
            {step !== 4 && <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>}
          </button>
        </div>
      </div>
    </div>
  );
}
