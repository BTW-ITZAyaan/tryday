'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const { data, error } = await supabase
          .from('trial_submissions')
          .select('*')
          .neq('user_email', 'anonymous@tryday.io')
          .order('score', { ascending: false })
          .order('created_at', { ascending: true })
          .limit(50);

        if (error) throw error;

        // Group by user, get their best score per task and overall
        const userMap = new Map<string, { email: string; name: string; scores: Map<string, number>; bestScore: number; completed: number }>();

        (data || []).forEach(sub => {
          const email = sub.user_email;
          if (!userMap.has(email)) {
            userMap.set(email, {
              email,
              name: email.split('@')[0],
              scores: new Map(),
              bestScore: 0,
              completed: 0
            });
          }
          const user = userMap.get(email)!;
          user.completed++;
          const currentBest = user.scores.get(sub.task_id) || 0;
          if (sub.score > currentBest) {
            user.scores.set(sub.task_id, sub.score);
            // Recalculate best
            let max = 0;
            user.scores.forEach(v => { if (v > max) max = v; });
            user.bestScore = max;
          }
        });

        const leaderboard = Array.from(userMap.values())
          .sort((a, b) => b.bestScore - a.bestScore || b.completed - a.completed)
          .slice(0, 20);

        setEntries(leaderboard);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadLeaderboard();
  }, [supabase]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', padding: '2rem 1rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <header style={{ marginBottom: '2rem' }}>
          <a href="/" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Tryday</a>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 'bold', color: '#fff', marginTop: '0.5rem', fontFamily: 'var(--font-display, Syne)' }}>
            🏆 Top Talent Leaderboard
          </h1>
          <p style={{ color: '#888', marginTop: '0.5rem' }}>Ranked by highest trial score and number of completions. Real skills, real proof.</p>
        </header>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#f87171', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Loading leaderboard...</div>
        ) : entries.length === 0 ? (
          <div style={{ background: '#121216', border: '1px solid #262630', padding: '3rem', borderRadius: '12px', textAlign: 'center', color: '#888' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>No scores recorded yet.</p>
            <p style={{ fontSize: '0.85rem' }}>Be the first to complete a trial and claim the top spot!</p>
          </div>
        ) : (
          <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#18181f', borderBottom: '1px solid #262630', color: '#a1a1aa' }}>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Rank</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Candidate</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Best Score</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Trials Done</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Fields</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, i) => {
                  const rank = i + 1;
                  const isTop3 = rank <= 3;
                  const rankColors = ['#fbbf24', '#a1a1aa', '#d97706'];
                  return (
                    <tr key={entry.email} style={{ borderBottom: '1px solid #1c1c24', background: rank === 1 ? 'rgba(251, 191, 36, 0.05)' : undefined }}>
                      <td style={{ padding: '14px 16px', fontWeight: 'bold', fontSize: '1.1rem', color: isTop3 ? rankColors[rank - 1] : '#888' }}>
                        #{rank}
                        {isTop3 && (
                          <span style={{ marginLeft: '6px', fontSize: '0.8rem' }}>
                            {rank === 1 && '🥇'}
                            {rank === 2 && '🥈'}
                            {rank === 3 && '🥉'}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: '14px 16px', fontWeight: '500', color: '#fff' }}>
                        {entry.name}
                        <span style={{ color: '#6b7280', fontSize: '0.8rem', fontWeight: 'normal', marginLeft: '8px' }}>
                          @{entry.email.split('@')[1]?.split('.')[0] || 'hidden'}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '1.25rem', fontWeight: 'bold', color: '#2dd4bf' }}>
                        {entry.bestScore}/100
                      </td>
                      <td style={{ padding: '14px 16px', color: '#d1d5db' }}>
                        {entry.completed}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {entry.scores && Array.from(entry.scores.keys()).map((task: unknown, idx) => {
                          const taskStr = String(task);
                          return (
                            <span key={idx} style={{ background: '#1c1c24', color: '#2dd4bf', border: '1px solid #2a2a35', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', marginRight: '4px', display: 'inline-block', marginBottom: '4px' }}>
                              {taskStr.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                            </span>
                          );
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2rem', color: '#6b7280', fontSize: '0.85rem' }}>
          Scores update in real-time as candidates complete trials on <a href="/" style={{ color: '#2dd4bf' }}>Tryday</a>.
        </div>
      </div>
    </div>
  );
}
