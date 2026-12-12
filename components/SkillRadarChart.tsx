'use client';

import { useState } from 'react';

export default function SkillRadarChart({ scores }: { scores: { category: string; score: number }[] }) {
  const defaultScores = scores?.length ? scores : [
    { category: 'Analytical Precision', score: 92 },
    { category: 'Code Quality', score: 88 },
    { category: 'Strategic Creative', score: 95 },
    { category: 'Problem Solving', score: 90 },
    { category: 'Execution Speed', score: 85 },
  ];

  return (
    <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', padding: '2rem' }}>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#fff' }}>Skill Competency Breakdown</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {defaultScores.map((item, idx) => (
          <div key={idx}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
              <span style={{ color: '#d1d5db', fontWeight: '500' }}>{item.category}</span>
              <span style={{ color: '#2dd4bf', fontWeight: 'bold' }}>{item.score}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: '#1c1c24', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${item.score}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #2dd4bf, #38bdf8)',
                  borderRadius: '4px',
                  transition: 'width 1s ease-out'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
