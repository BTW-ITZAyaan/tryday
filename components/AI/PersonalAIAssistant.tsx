'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export default function PersonalAIAssistant({ userArchetype, completedTrials }: { userArchetype: string; completedTrials: string[] }) {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'assistant', text: `Welcome to your personal Tryday AI Career Agent! I know you're a **${userArchetype}** with ${completedTrials.length} trial${completedTrials.length !== 1 ? 's' : ''} completed. How can I help you today?`, timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'career_coach' | 'trial_mentor' | 'skill_builder'>('career_coach');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(true);
  const [aiSource, setAiSource] = useState<'claude' | 'heuristic' | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg, timestamp: new Date() }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          userMessage: userMsg,
          userArchetype,
          completedTrials,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiSource(data.source || 'heuristic');
        setMessages((prev) => [...prev, { sender: 'assistant', text: data.reply, timestamp: new Date() }]);
      } else {
        // Fallback on error
        const ctx = `Archetype: ${userArchetype}. Completed: ${completedTrials.join(', ') || 'none'}.`;
        let reply = '';
        if (mode === 'career_coach') reply = generateCareerResponse(userMsg, ctx);
        else if (mode === 'trial_mentor') reply = generateMentorResponse(userMsg, ctx);
        else reply = generateSkillResponse(userMsg, ctx);
        setAiSource('heuristic');
        setMessages((prev) => [...prev, { sender: 'assistant', text: reply, timestamp: new Date() }]);
      }
    } catch (err) {
      console.error('AI Agent error:', err);
      // Fallback
      const ctx = `Archetype: ${userArchetype}. Completed: ${completedTrials.join(', ') || 'none'}.`;
      let reply = '';
      if (mode === 'career_coach') reply = generateCareerResponse(userMsg, ctx);
      else if (mode === 'trial_mentor') reply = generateMentorResponse(userMsg, ctx);
      else reply = generateSkillResponse(userMsg, ctx);
      setAiSource('heuristic');
      setMessages((prev) => [...prev, { sender: 'assistant', text: reply, timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: isOpen ? '420px' : 'auto',
        maxWidth: 'calc(100vw - 48px)',
        height: isOpen ? '600px' : 'auto',
        background: '#121216',
        border: '1px solid #2a2a35',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        animation: isOpen ? 'fadeIn 0.3s ease-out' : undefined,
      }}
    >
      {/* Header */}
      <div style={{ background: '#18181f', padding: '14px 16px', borderBottom: '1px solid #262630', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#2dd4bf', boxShadow: '0 0 10px #2dd4bf' }} />
          <strong style={{ fontSize: '0.95rem', color: '#fff' }}>Tryday AI Career Agent</strong>
          {aiSource && (
            <span style={{
              fontSize: '0.65rem',
              padding: '2px 6px',
              borderRadius: '4px',
              background: aiSource === 'claude' ? '#042f2e' : '#2a2a35',
              color: aiSource === 'claude' ? '#2dd4bf' : '#888',
              border: aiSource === 'claude' ? '1px solid #115e59' : 'none',
            }}>
              {aiSource === 'claude' ? '🤖 Powered by Claude' : '⚡ Local heuristic'}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as typeof mode)}
            style={{ background: '#09090c', border: '1px solid #333', color: '#fff', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', outline: 'none' }}
          >
            <option value="career_coach">🎯 Career Coach</option>
            <option value="trial_mentor">🧪 Trial Mentor</option>
            <option value="skill_builder">📈 Skill Builder</option>
          </select>
          <button
            onClick={() => setIsOpen(false)}
            style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1.1rem', padding: '4px' }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              background: msg.sender === 'user' ? '#2dd4bf' : '#1c1c24',
              color: msg.sender === 'user' ? '#000' : '#e5e7eb',
              padding: '10px 14px',
              borderRadius: '12px',
              fontSize: '0.875rem',
              maxWidth: '85%',
              lineHeight: '1.5',
              fontWeight: msg.sender === 'user' ? '500' : 'normal',
              border: msg.sender === 'assistant' ? '1px solid #2a2a35' : 'none',
            }}
          >
            {msg.text}
            <div style={{ fontSize: '0.65rem', opacity: 0.6, marginTop: '4px', textAlign: 'right' }}>
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: 'flex-start', background: '#1c1c24', color: '#888', padding: '10px 14px', borderRadius: '12px', fontSize: '0.875rem' }}>
            <span style={{ display: 'inline-block', animation: 'pulse 1.5s infinite' }}>●●●</span> Thinking...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} style={{ borderTop: '1px solid #262630', padding: '12px', display: 'flex', gap: '8px', background: '#18181f' }}>
        <input
          type="text"
          placeholder="Ask about careers, trials, skills..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, background: '#09090c', border: '1px solid #333', borderRadius: '8px', padding: '10px 12px', color: '#fff', fontSize: '0.875rem', outline: 'none' }}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          style={{ background: '#2dd4bf', color: '#000', border: 'none', borderRadius: '8px', padding: '0 16px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.875rem', opacity: input.trim() && !loading ? 1 : 0.5 }}
        >
          Send
        </button>
      </form>
    </div>
  );
}

// Fallback heuristic responses (used when API unavailable)
function generateCareerResponse(query: string, ctx: string): string {
  const q = query.toLowerCase();
  if (q.includes('next') || q.includes('career') || q.includes('path') || q.includes('what job')) {
    return `Based on your **${ctx.split('.')[0]}**, you're well-positioned for roles like:
• **FinTech Operations Analyst** — leverage your reconciliation precision
• **Backend Engineer (QA-heavy)** — your bug-hunting trials translate directly
• **Growth Marketing Analyst** — your budget reallocation work shows strategic thinking

Want me to map out a 30-day prep plan for any of these?`;
  }
  if (q.includes('resume') || q.includes('cv') || q.includes('portfolio')) {
    return `Your Tryday trials ARE your portfolio. Each completed trial gives you:
✅ Real company problem context
✅ Verified score from automated evaluation
✅ Manager-style feedback you can quote

I'd recommend adding a "Verified Work Trials" section to your LinkedIn with links to your Tryday report. Would you like a template?`;
  }
  return `As your Career Coach, I see **${ctx}**.

Your archetype suggests you thrive in roles with clear metrics and systematic problem-solving. The companies that will value you most are those with complex operational or technical challenges.

What's on your mind — interview prep, salary negotiation, or picking your next trial?`;
}

function generateMentorResponse(query: string, ctx: string): string {
  const q = query.toLowerCase();
  if (q.includes('finance') || q.includes('invoice')) {
    return `**Finance Trial Hint:** Focus on the line-item math. One invoice has a quantity × price mismatch. Check every row — don't just trust the stated totals. The discrepancy is usually in the third or fourth line item.`;
  }
  if (q.includes('coding') || q.includes('bug') || q.includes('checkout')) {
    return `**Coding Trial Hint:** The bug is in how discounts accumulate when multiple items trigger edge cases (zero quantity, negative price). Trace through the loop manually with: qty=0, price=-5, then qty=2, price=10.`;
  }
  if (q.includes('marketing') || q.includes('budget') || q.includes('campaign')) {
    return `**Marketing Trial Hint:** The brief gives you three channels with different CACs and LTVs. Don't just maximize ROAS — the manager wants you to balance acquisition volume with long-term cohort value.`;
  }
  return `I'm your Trial Mentor — I know every brief, twist, and evaluation rubric on Tryday.

**Which trial are you working on?**
• Finance: "Reconcile Q3 Vendor Discrepancy"
• Coding: "Fix Checkout Bug"
• Marketing: "Q4 Budget Reallocation"

Ask me anything — I'll give hints without spoiling the solution.`;
}

function generateSkillResponse(query: string, ctx: string): string {
  const q = query.toLowerCase();
  if (q.includes('gap') || q.includes('weak') || q.includes('improve')) {
    return `**Skill Gaps Detected from your ${ctx.split('. ')[1]}:**

1. **Strategic Creative** (score ~${Math.max(40, 85 - 8)}) — You're analytical by default. Practice open-ended framing.
2. **Execution Speed** — Your thoroughness is a strength, but timed drills help.

**Micro-Plan (15 min/day):**
• Mon/Wed: 1 case study from *Marketing Week* — write a 100-word strategy
• Tue/Thu: 1 LeetCode Easy — focus on clean first pass
• Fri: Write a 200-word "manager note" explaining your approach

Want a custom 2-week calendar?`;
  }
  if (q.includes('resource') || q.includes('learn') || q.includes('study')) {
    return `**Curated Resources for ${ctx.split('.')[0]}:**

📚 **Read:** *Thinking in Systems* (Donella Meadows) — analytical precision
🎥 **Watch:** "System Design Primer" (Gaurav Sen) — structured problem solving
🛠 **Practice:** Tryday's next trial drop (check /leaderboard for live challenges)

Your next trial should push your weakest dimension. Want me to recommend which one?`;
  }
  return `As your Skill Builder, I analyze your **${ctx}** and create targeted growth plans.

Your profile shows high **Analytical Precision** and **Problem Solving** — double down on **Strategic Creative** to become a "T-shaped" candidate.

**Quick wins this week:**
1. Attempt a Marketing trial (stretches creative framing)
2. Write a 300-word post-mortem on your last trial — what would you change?
3. Teach the bug you fixed to a peer (Feynman technique)

Want a personalized 30-day skill sprint?`;
}