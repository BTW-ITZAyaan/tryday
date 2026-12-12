'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PartnersPage() {
  const [step, setStep] = useState<'landing' | 'intake' | 'success'>('landing');
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    companySize: '11-50',
    industry: 'SaaS',
    problemType: 'coding',
    problemTitle: '',
    problemDescription: '',
    starterTemplate: '',
    expectedOutcome: '',
    anonymizationConsent: false,
    followUpConsent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/partner-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Submission failed');
      }

      setStep('success');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', fontFamily: 'var(--font-sans, sans-serif)' }}>
      {/* Navigation */}
      <nav style={{ borderBottom: '1px solid #1f1f23', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}>
          <span style={{ fontFamily: 'var(--font-display, Syne)', fontSize: '1.5rem' }}>Tryday</span>
        </Link>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/leaderboard" style={{ color: '#888', textDecoration: 'none', fontSize: '0.9rem' }}>Leaderboard</Link>
          <Link href="/employers/new" style={{ background: '#2dd4bf', color: '#000', padding: '0.6rem 1.2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}>Post a Trial</Link>
        </div>
      </nav>

      {step === 'landing' && (
        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem' }}>
          {/* Hero */}
          <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ display: 'inline-block', background: 'rgba(45, 212, 191, 0.1)', border: '1px solid rgba(45, 212, 191, 0.3)', color: '#2dd4bf', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              🤝 For Hiring Teams & Engineering Leaders
            </span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 'bold', color: '#fff', lineHeight: '1.1', marginBottom: '1.5rem', fontFamily: 'var(--font-display, Syne)' }}>
              Stop Guessing.<br/>Start <span style={{ color: '#2dd4bf' }}>Hiring on Proof</span>.
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#a1a1aa', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
              Submit one real problem your team is solving. We anonymize it, 50+ candidates solve it, you get ranked talent with verified work artifacts — before the first interview.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => setStep('intake')}
                style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '1rem 2rem', borderRadius: '10px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
              >
                Submit a Problem →
              </button>
              <Link href="/employers/new" style={{ background: 'transparent', color: '#fff', border: '1px solid #333', padding: '1rem 2rem', borderRadius: '10px', fontWeight: 'bold', fontSize: '1rem', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                Build a Full Trial
              </Link>
            </div>
          </section>

          {/* Value Props */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
            {[
              { icon: '⚡', title: 'Real Signal in 2 Hours', desc: 'A Tryday trial replaces 5 interview rounds. Candidates solve your actual problem; you evaluate working solutions.' },
              { icon: '🔒', title: 'Zero IP Risk', desc: 'We anonymize company names, strip proprietary data, and sanitize figures. Your problem becomes a generic scenario.' },
              { icon: '🎯', title: 'Pre-Vetted Candidates', desc: 'Only candidates who pass automated evaluation + AI review reach your dashboard. No noise, just proof.' },
              { icon: '📊', title: 'Verified Artifacts', desc: 'Every submission includes code/analysis, AI feedback, and a shareable certificate. Candidates can\'t fake it.' },
            ].map((v, i) => (
              <div key={i} style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', padding: '2rem', transition: 'border-color 0.2s' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{v.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>{v.title}</h3>
                <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: '1.5' }}>{v.desc}</p>
              </div>
            ))}
          </section>

          {/* How it Works */}
          <section style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: '2.5rem', fontFamily: 'var(--font-display, Syne)' }}>
              How It Works
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
              {[
                { step: 1, title: 'Submit Problem', desc: 'Fill a 5-min form: the bug, the data discrepancy, or the campaign puzzle. Include starter template if you have one.' },
                { step: 2, title: 'We Curate & Anonymize', desc: 'Our team strips identifiers, generalizes context, and publishes as a Tryday trial (Finance / Coding / Marketing).' },
                { step: 3, title: 'Candidates Solve It', desc: 'Students & career switchers attempt the trial in a real dev environment (VS Code, SQL, analytics tools).' },
                { step: 4, title: 'You Get Ranked Talent', desc: 'Auto-scored + AI-reviewed submissions land in your dashboard. Invite top performers to interview.' },
              ].map((s) => (
                <div key={s.step} style={{ position: 'relative', paddingLeft: '3rem' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, width: '40px', height: '40px', borderRadius: '50%', background: '#2dd4bf', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    {s.step}
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>{s.title}</h3>
                  <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: '1.5' }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pilot Program */}
          <section style={{ background: 'linear-gradient(135deg, #121216 0%, #1a1625 100%)', border: '1px solid #2dd4bf33', borderRadius: '20px', padding: '3rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display, Syne)' }}>
              Join the Pilot Program (Free)
            </h2>
            <p style={{ color: '#aaa', maxWidth: '600px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
              We're onboarding 10 companies for a zero-cost pilot. Submit 1 problem → get 20+ verified candidates → hire with confidence.
            </p>
            <ul style={{ textAlign: 'left', maxWidth: '500px', margin: '0 auto 2rem', color: '#d1d5db', lineHeight: '2', display: 'inline-block' }}>
              <li>✅ No commitment, no contract</li>
              <li>✅ Full anonymization included</li>
              <li>✅ Access to candidate dashboard</li>
              <li>✅ Direct intro to top 3 performers</li>
            </ul>
            <button
              onClick={() => setStep('intake')}
              style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '1rem 2.5rem', borderRadius: '10px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
            >
              Apply for Pilot →
            </button>
          </section>
        </main>
      )}

      {step === 'intake' && (
        <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 2rem 4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <Link href="/partners" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back</Link>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[1, 2, 3].map((s) => (
                <div key={s} style={{ width: '40px', height: '4px', borderRadius: '2px', background: s <= (step === 'intake' ? 2 : 3) ? '#2dd4bf' : '#222' }} />
              ))}
            </div>
          </div>

          <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', padding: '2.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>Submit Your Problem</h2>
            <p style={{ color: '#888', marginBottom: '2rem' }}>Takes ~5 minutes. We'll follow up within 24 hours to confirm details.</p>

            {error && (
              <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#f87171', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Company Info */}
              <fieldset style={{ border: 'none', marginBottom: '2rem', padding: 0 }}>
                <legend style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a1a1aa', marginBottom: '1rem' }}>Company & Contact</legend>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Company Name *</label>
                    <input type="text" required placeholder="Acme Corp" value={formData.companyName} onChange={(e) => handleChange('companyName', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Your Name *</label>
                    <input type="text" required placeholder="Sarah Jenkins" value={formData.contactName} onChange={(e) => handleChange('contactName', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Work Email *</label>
                    <input type="email" required placeholder="sarah@acme.com" value={formData.contactEmail} onChange={(e) => handleChange('contactEmail', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Company Size *</label>
                    <select value={formData.companySize} onChange={(e) => handleChange('companySize', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}>
                      <option value="1-10">1-10</option>
                      <option value="11-50">11-50</option>
                      <option value="51-200">51-200</option>
                      <option value="201-500">201-500</option>
                      <option value="500+">500+</option>
                    </select>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Industry *</label>
                    <select value={formData.industry} onChange={(e) => handleChange('industry', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}>
                      <option value="SaaS">SaaS / Software</option>
                      <option value="FinTech">FinTech / Finance</option>
                      <option value="E-commerce">E-commerce / Retail</option>
                      <option value="HealthTech">HealthTech / Biotech</option>
                      <option value="EdTech">EdTech</option>
                      <option value="AI/ML">AI / ML Infrastructure</option>
                      <option value="DevTools">Developer Tools</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Problem Details */}
              <fieldset style={{ border: 'none', marginBottom: '2rem', padding: 0 }}>
                <legend style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a1a1aa', marginBottom: '1rem' }}>The Problem</legend>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Problem Type *</label>
                    <select value={formData.problemType} onChange={(e) => handleChange('problemType', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}>
                      <option value="coding">💻 Coding / Engineering (bug, feature, refactor)</option>
                      <option value="finance">💰 Finance / Operations (reconciliation, modeling, analysis)</option>
                      <option value="marketing">📈 Marketing / Growth (campaign, CRO, budget allocation)</option>
                      <option value="data">📊 Data / Analytics (SQL, visualization, pipeline)</option>
                      <option value="product">🎯 Product / Strategy (spec, prioritization, metrics)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Problem Title *</label>
                    <input type="text" required placeholder="e.g. Fix race condition in payment webhook handler" value={formData.problemTitle} onChange={(e) => handleChange('problemTitle', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Describe the Problem *</label>
                    <textarea required rows={4} placeholder="What happened? What's the impact? What does 'solved' look like? Include any error messages, constraints, or business context." value={formData.problemDescription} onChange={(e) => handleChange('problemDescription', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none', lineHeight: '1.5', fontFamily: 'inherit' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Starter Template (Code, Data, or Brief)</label>
                    <textarea rows={6} placeholder="// Paste starter code, SQL schema, CSV sample, or campaign data here..." value={formData.starterTemplate} onChange={(e) => handleChange('starterTemplate', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#38bdf8', fontSize: '0.85rem', fontFamily: 'monospace', outline: 'none', lineHeight: '1.5' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Expected Outcome / Success Criteria *</label>
                    <textarea required rows={3} placeholder="What should the candidate deliver? Working fix? Analysis doc? SQL query? Be specific." value={formData.expectedOutcome} onChange={(e) => handleChange('expectedOutcome', e.target.value)} style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none', lineHeight: '1.5', fontFamily: 'inherit' }} />
                  </div>
                </div>
              </fieldset>

              {/* Consents */}
              <fieldset style={{ border: 'none', marginBottom: '2rem', padding: 0 }}>
                <legend style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a1a1aa', marginBottom: '1rem' }}>Consent & Next Steps</legend>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer', fontSize: '0.9rem', color: '#d1d5db', lineHeight: '1.5' }}>
                    <input type="checkbox" required checked={formData.anonymizationConsent} onChange={(e) => handleChange('anonymizationConsent', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#2dd4bf', marginTop: '2px' }} />
                    <span>I consent to Tryday anonymizing and publishing this problem as a candidate trial (company names, proprietary data, and identifiable figures will be removed)</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer', fontSize: '0.9rem', color: '#d1d5db', lineHeight: '1.5' }}>
                    <input type="checkbox" checked={formData.followUpConsent} onChange={(e) => handleChange('followUpConsent', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#2dd4bf', marginTop: '2px' }} />
                    <span>Keep me updated on candidate submissions and platform updates (optional)</span>
                  </label>
                </div>
              </fieldset>

              <button type="submit" disabled={submitting} style={{ width: '100%', background: '#2dd4bf', color: '#000', border: 'none', padding: '1rem', borderRadius: '10px', fontWeight: 'bold', fontSize: '1rem', cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1 }}>
                {submitting ? 'Submitting...' : 'Submit for Curation →'}
              </button>
            </form>
          </div>
        </main>
      )}

      {step === 'success' && (
        <main style={{ maxWidth: '600px', margin: '0 auto', padding: '6rem 2rem', textAlign: 'center' }}>
          <div style={{ background: '#121216', border: '1px solid #2dd4bf', borderRadius: '20px', padding: '4rem 3rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎉</div>
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display, Syne)' }}>
              Problem Submitted!
            </h2>
            <p style={{ color: '#aaa', marginBottom: '2rem', lineHeight: '1.6', fontSize: '1.1rem' }}>
              Thanks <strong style={{ color: '#2dd4bf' }}>{formData.contactName}</strong> from <strong style={{ color: '#2dd4bf' }}>{formData.companyName}</strong>.
              Our curation team will review and reach out to <strong style={{ color: '#2dd4bf' }}>{formData.contactEmail}</strong> within 24 hours.
            </p>
            <div style={{ background: '#18181f', border: '1px solid #2a2a35', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem', textAlign: 'left' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#d1d5db' }}>
                <strong>What happens next:</strong>
              </p>
              <ul style={{ margin: '1rem 0 0', paddingLeft: '1.25rem', color: '#888', fontSize: '0.85rem', lineHeight: '1.8' }}>
                <li>We sanitize & generalize your problem</li>
                <li>Publish as a Tryday trial (Finance/Coding/Marketing)</li>
                <li>Candidates solve it in real dev environments</li>
                <li>You get a ranked dashboard of top performers</li>
              </ul>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link href="/partners" style={{ background: '#2dd4bf', color: '#000', padding: '0.85rem 1.75rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
                Submit Another Problem
              </Link>
              <Link href="/" style={{ background: '#1c1c24', color: '#fff', border: '1px solid #333', padding: '0.85rem 1.75rem', borderRadius: '8px', fontWeight: '500', textDecoration: 'none' }}>
                Back to Hub
              </Link>
            </div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #1f1f23', padding: '2rem', textAlign: 'center', color: '#666', fontSize: '0.85rem' }}>
        <p>Tryday — Real work trials for real hiring decisions.</p>
      </footer>
    </div>
  );
}