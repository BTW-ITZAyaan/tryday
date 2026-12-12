'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import SkillRadarChart from '@/components/SkillRadarChart';
import PersonalAIAssistant from '@/components/AI/PersonalAIAssistant';

const ARCHETYPES = {
  'finance-reconcile-invoice': { type: 'Analytical Precision', tag: 'FinTech • Operations • Data' },
  'coding-checkout-bug': { type: 'Logical Problem Solver', tag: 'Backend • DevOps • QA' },
  'marketing-budget-reallocation': { type: 'Strategic Creative', tag: 'Growth • Product Marketing • Brand' },
};

export default function FitReportPage() {
  const [user, setUser] = useState<any>(null);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        const { data } = await supabase
          .from('trial_submissions')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        setSubmissions(data || []);
      }
      setLoading(false);
    }
    loadData();
  }, [supabase]);

  // Determine archetype from completed trials
  const completedTasks = submissions.filter(s => s.status === 'completed' || s.status === 'approved');
  const uniqueTasks = [...new Set(completedTasks.map(s => s.task_id))];
  const primaryArchetype = uniqueTasks[0] ? ARCHETYPES[uniqueTasks[0] as keyof typeof ARCHETYPES] || { type: 'Explorer', tag: 'Multi-disciplinary' } : null;
  const scoreAvg = completedTasks.length ? Math.round(completedTasks.reduce((a, b) => a + (b.score || 90), 0) / completedTasks.length) : 0;

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        Loading your report...
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ background: '#121216', border: '1px solid #262630', padding: '3rem', borderRadius: '16px', maxWidth: '480px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Fit Report</h1>
          <p style={{ color: '#888', marginBottom: '2rem' }}>Sign in to see your personalized career archetype based on your trial results.</p>
          <Link href="/" style={{ background: '#2dd4bf', color: '#000', padding: '1rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}>
            Sign in with Google
          </Link>
        </div>
      </div>
    );
  }

  if (!primaryArchetype) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#fff', padding: '4rem 1rem' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Your Fit Report is Empty</h1>
          <p style={{ color: '#888', fontSize: '1.1rem', marginBottom: '2rem' }}>Complete your first trial to unlock your personalized career archetype.</p>
          <Link href="/" style={{ background: '#2dd4bf', color: '#000', padding: '1rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}>
            Start a Trial
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', padding: '2rem 1rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <Link href="/" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Tryday</Link>
        </div>

        {/* Main Archetype Card */}
        <div style={{ background: 'linear-gradient(135deg, #121216 0%, #1a1826 100%)', border: '1px solid #372a4a', borderRadius: '20px', padding: '3rem', marginBottom: '2rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% -50%, rgba(45, 212, 191, 0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#2dd4bf', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              Your Career Archetype
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem', fontFamily: 'var(--font-display, Syne)', lineHeight: 1.1 }}>
              {primaryArchetype.type}
            </h1>
            <div style={{ display: 'inline-flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.5rem' }}>
              {primaryArchetype.tag.split('•').map((t, i) => (
                <span key={i} style={{ background: '#042f2e', color: '#2dd4bf', border: '1px solid #115e59', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem' }}>
                  {t.trim()}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2dd4bf' }}>{scoreAvg}</div>
                <div style={{ fontSize: '0.85rem', color: '#888' }}>Avg Score</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#d4a843' }}>{completedTasks.length}</div>
                <div style={{ fontSize: '0.85rem', color: '#888' }}>Trials Done</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#38bdf8' }}>{uniqueTasks.length}</div>
                <div style={{ fontSize: '0.85rem', color: '#888' }}>Fields Explored</div>
              </div>
            </div>
          </div>
        </div>

        {/* Insights + Skill Radar */}
        <div style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '12px', padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fff' }}>What This Means for You</h2>
            <p style={{ color: '#d1d5db', lineHeight: '1.7', marginBottom: '1rem' }}>
              Your trial results indicate a strong affinity for <strong>{primaryArchetype.type.toLowerCase()}</strong> work —
              the kind of role where attention to detail, systematic thinking, and measurable outcomes are valued daily.
            </p>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Companies in {primaryArchetype.tag.split('•')[0].trim()} and similar spaces often look for candidates who can
              demonstrate real problem-solving evidence rather than just credentials. Your completed trials are exactly that proof.
            </p>
          </div>
          <SkillRadarChart
            scores={[
              { category: 'Analytical Precision', score: scoreAvg },
              { category: 'Code Quality', score: Math.min(100, scoreAvg + 5) },
              { category: 'Strategic Creative', score: Math.max(40, scoreAvg - 8) },
              { category: 'Problem Solving', score: scoreAvg },
              { category: 'Execution Speed', score: Math.min(100, scoreAvg + 2) },
            ]}
          />
        </div>

        {/* Trial History */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fff' }}>Your Trial History</h2>
          <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '12px', overflow: 'hidden' }}>
            {completedTasks.map((sub, i) => (
              <div key={sub.id || i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.25rem', borderBottom: i < completedTasks.length - 1 ? '1px solid #1c1c24' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: '#042f2e', color: '#2dd4bf', padding: '8px 12px', borderRadius: '8px', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    {sub.task_id}
                  </div>
                  <div>
                    <div style={{ fontWeight: '500', color: '#fff' }}>{sub.task_id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888' }}>
                      {new Date(sub.created_at).toLocaleDateString()} • {sub.notes ? sub.notes.slice(0, 60) + '...' : 'No notes'}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#2dd4bf' }}>{sub.score}/100</div>
                  <span style={{ background: '#042f2e', color: '#2dd4bf', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem' }}>
                    {sub.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps / CTA */}
        <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', padding: '2rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#fff' }}>What&apos;s Next?</h3>
          <p style={{ color: '#888', marginBottom: '1.5rem' }}>Your archetype opens doors. Here are your power moves:</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" style={{ background: '#2dd4bf', color: '#000', padding: '0.85rem 1.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
              Explore More Company Trials
            </Link>
            <Link href="/admin" style={{ background: '#1c1c24', color: '#fff', border: '1px solid #333', padding: '0.85rem 1.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '500' }}>
              View Admin Dashboard
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem', color: '#6b7280', fontSize: '0.8rem' }}>
          Share your archetype: #TrydayFitReport
        </div>

        {/* Personal AI Career Agent */}
        <div style={{ marginTop: '2rem' }}>
          <PersonalAIAssistant
            userArchetype={primaryArchetype.type}
            completedTrials={uniqueTasks}
          />
        </div>
      </div>
    </div>
  );
}
