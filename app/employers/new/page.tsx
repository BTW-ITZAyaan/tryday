'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function EmployerTaskWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    industry: 'FinTech',
    taskTitle: '',
    brief: '',
    starterCode: '',
    managerName: '',
    managerRole: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', padding: '3rem 1rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <header style={{ marginBottom: '2rem' }}>
          <Link href="/" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Tryday</Link>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 'bold', color: '#fff', marginTop: '0.5rem', fontFamily: 'var(--font-display, Syne)' }}>
            🏢 Post a Company Trial
          </h1>
          <p style={{ color: '#888', marginTop: '0.5rem' }}>
            Turn a real problem your team is facing into a Tryday work simulation. Test candidates on actual work before interviewing.
          </p>
        </header>

        {submitted ? (
          <div style={{ background: '#121216', border: '1px solid #2dd4bf', borderRadius: '16px', padding: '3rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: '#fff' }}>Trial Submitted Successfully!</h2>
            <p style={{ color: '#aaa', marginBottom: '2rem', lineHeight: '1.6' }}>
              Our curation team is anonymizing figures and preparing your challenge for the Tryday platform. We will notify you at <strong style={{ color: '#2dd4bf' }}>{formData.companyName}</strong> when candidates begin submitting solutions.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link href="/" style={{ background: '#2dd4bf', color: '#000', padding: '0.85rem 1.75rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
                Return to Hub
              </Link>
              <button
                onClick={() => { setSubmitted(false); setStep(1); }}
                style={{ background: '#1c1c24', color: '#fff', border: '1px solid #333', padding: '0.85rem 1.75rem', borderRadius: '8px', fontWeight: '500', cursor: 'pointer' }}
              >
                Submit Another
              </button>
            </div>
          </div>
        ) : (
          <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', padding: '2.5rem' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '2rem' }}>
              {[1, 2, 3].map((s) => (
                <div key={s} style={{ flex: 1, height: '4px', borderRadius: '2px', background: s <= step ? '#2dd4bf' : '#222' }} />
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: '#fff' }}>Step 1: Company & Manager Details</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Company Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Corp"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Industry / Field</label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                      >
                        <option value="FinTech">FinTech / Finance</option>
                        <option value="SaaS">SaaS / Coding & Dev</option>
                        <option value="Growth">Growth / Marketing</option>
                        <option value="Operations">Operations / Strategy</option>
                      </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Manager Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sarah Jenkins"
                          value={formData.managerName}
                          onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
                          style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Manager Role</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. VP of Finance"
                          value={formData.managerRole}
                          onChange={(e) => setFormData({ ...formData, managerRole: e.target.value })}
                          style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                        />
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '0.85rem 2rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      Next: Trial Brief →
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: '#fff' }}>Step 2: The Challenge Brief</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Trial Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Reconcile Q3 Vendor Discrepancy"
                        value={formData.taskTitle}
                        onChange={(e) => setFormData({ ...formData, taskTitle: e.target.value })}
                        style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Manager Brief & Problem Statement</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Describe the problem your team faced, what data or code template the candidate starts with, and what successful output looks like..."
                        value={formData.brief}
                        onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                        style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '0.95rem', outline: 'none', lineHeight: '1.5' }}
                      />
                    </div>
                  </div>
                  <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      style={{ background: '#1c1c24', color: '#fff', border: '1px solid #333', padding: '0.85rem 1.75rem', borderRadius: '8px', fontWeight: '500', cursor: 'pointer' }}
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '0.85rem 2rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      Next: Starter Workspace →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: '#fff' }}>Step 3: Starter Code / Dataset Template</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '6px' }}>Starter Code or Spreadsheet Data Template</label>
                      <textarea
                        required
                        rows={6}
                        placeholder="// Paste starter code, JSON dataset, or spreadsheet template here..."
                        value={formData.starterCode}
                        onChange={(e) => setFormData({ ...formData, starterCode: e.target.value })}
                        style={{ width: '100%', background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '12px', color: '#38bdf8', fontSize: '0.9rem', fontFamily: 'monospace', outline: 'none', lineHeight: '1.5' }}
                      />
                    </div>
                    <div style={{ background: '#18181f', padding: '1rem', borderRadius: '8px', border: '1px solid #2a2a35' }}>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: '#aaa' }}>
                        🔒 <strong>Privacy Guarantee:</strong> Tryday automatically sanitizes all company names and private figures before publication.
                      </p>
                    </div>
                  </div>
                  <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      style={{ background: '#1c1c24', color: '#fff', border: '1px solid #333', padding: '0.85rem 1.75rem', borderRadius: '8px', fontWeight: '500', cursor: 'pointer' }}
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '0.85rem 2.25rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}
                    >
                      Publish Trial 🚀
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
