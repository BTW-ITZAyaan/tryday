'use client';

import { useState } from 'react';

export default function ShareableCredentialCard({ userEmail, taskTitle, score, archetype }: { userEmail: string; taskTitle: string; score: number; archetype: string }) {
  const [copied, setCopied] = useState(false);
  const name = userEmail ? userEmail.split('@')[0] : 'Candidate';

  const handleCopy = () => {
    navigator.clipboard.writeText(`I just completed the ${taskTitle} trial on Tryday with a score of ${score}/100! My Career Archetype is "${archetype}". #TrydayCertified #CareerTrial`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #121216 0%, #1c192c 100%)',
      border: '1px solid #3b3054',
      borderRadius: '20px',
      padding: '2.5rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
      margin: '2rem 0'
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #2dd4bf, #38bdf8, #818cf8)' }} />

      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#2dd4bf', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Verified Tryday Credential
      </div>

      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.25rem', fontFamily: 'var(--font-display, Syne)' }}>
        {name}
      </h2>
      <p style={{ color: '#a5b4fc', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        Career Archetype: <strong style={{ color: '#fff' }}>{archetype}</strong>
      </p>

      <div style={{ display: 'inline-flex', gap: '2rem', background: 'rgba(9, 9, 12, 0.6)', padding: '1.25rem 2rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '1.75rem' }}>
        <div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#2dd4bf' }}>{score}/100</div>
          <div style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase' }}>Trial Score</div>
        </div>
        <div style={{ width: '1px', background: '#333' }} />
        <div>
          <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#38bdf8' }}>Verified</div>
          <div style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase' }}>Proof of Work</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button
          onClick={handleCopy}
          style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '0.8rem 1.75rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem' }}
        >
          {copied ? '✅ Copied Share Text!' : '🔗 Copy Share Badge'}
        </button>
      </div>

      <div style={{ marginTop: '1.25rem', fontSize: '0.75rem', color: '#6b7280' }}>
        Task: {taskTitle} • Verified by Tryday Engine
      </div>
    </div>
  );
}
