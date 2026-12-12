'use client';

import { useState } from 'react';

export default function MentorHintModal({ taskTitle }: { taskTitle: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState<{ sender: 'user' | 'mentor'; text: string }[]>([
    { sender: 'mentor', text: `Hi there! I'm your AI Mentor for this ${taskTitle} trial. Stuck on anything or want a quick hint? Ask me anytime!` }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userQ = question;
    setChat((prev) => [...prev, { sender: 'user', text: userQ }]);
    setQuestion('');
    setLoading(true);

    setTimeout(() => {
      let hint = "Take a close look at the calculation or requirements in the brief. Make sure all edge cases are handled!";
      const qLower = userQ.toLowerCase();
      if (qLower.includes('invoice') || qLower.includes('billing') || qLower.includes('finance')) {
        hint = "Check each line item's quantity multiplied by its price. Does it match the stated line total? One of them is incorrect.";
      } else if (qLower.includes('code') || qLower.includes('bug') || qLower.includes('checkout')) {
        hint = "Look closely at how discounts or totals are accumulated or if any boundary condition (like zero or negative values) is mishandled.";
      } else if (qLower.includes('marketing') || qLower.includes('campaign') || qLower.includes('budget')) {
        hint = "Focus on the target audience demographics and align the ROI metric with the primary campaign goal.";
      }

      setChat((prev) => [...prev, { sender: 'mentor', text: hint }]);
      setLoading(false);
    }, 600);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: '#2dd4bf',
          color: '#000',
          border: 'none',
          padding: '12px 18px',
          borderRadius: '30px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(45, 212, 191, 0.4)',
          zIndex: 90,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.9rem'
        }}
      >
        💬 Ask AI Mentor
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '80px',
          right: '24px',
          width: '360px',
          maxWidth: 'calc(100vw - 48px)',
          background: '#121216',
          border: '1px solid #2a2a35',
          borderRadius: '16px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.6)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{ background: '#18181f', padding: '12px 16px', borderBottom: '1px solid #262630', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2dd4bf' }} />
              <strong style={{ fontSize: '0.9rem', color: '#fff' }}>Tryday AI Mentor</strong>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1.1rem' }}
            >
              ✕
            </button>
          </div>

          <div style={{ padding: '14px', height: '260px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {chat.map((c, i) => (
              <div
                key={i}
                style={{
                  alignSelf: c.sender === 'user' ? 'flex-end' : 'flex-start',
                  background: c.sender === 'user' ? '#2dd4bf' : '#1c1c24',
                  color: c.sender === 'user' ? '#000' : '#e5e7eb',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  maxWidth: '85%',
                  lineHeight: '1.4',
                  fontWeight: c.sender === 'user' ? '500' : 'normal'
                }}
              >
                {c.text}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', background: '#1c1c24', color: '#888', padding: '8px 12px', borderRadius: '10px', fontSize: '0.85rem' }}>
                Thinking...
              </div>
            )}
          </div>

          <form onSubmit={handleSend} style={{ borderTop: '1px solid #262630', padding: '10px', display: 'flex', gap: '8px', background: '#18181f' }}>
            <input
              type="text"
              placeholder="Ask for a hint or clarification..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              style={{ flex: 1, background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '8px 10px', color: '#fff', fontSize: '0.85rem', outline: 'none' }}
            />
            <button
              type="submit"
              style={{ background: '#2dd4bf', color: '#000', border: 'none', borderRadius: '8px', padding: '0 12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
