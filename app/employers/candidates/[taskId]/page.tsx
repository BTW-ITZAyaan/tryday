'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';

interface Submission {
  id: string;
  user_id: string;
  task_id: string;
  field: string;
  answer: string;
  ai_feedback: string | null;
  ai_score: number | null;
  status: string;
  submitted_at: string;
  time_spent_minutes: number | null;
  user_email: string;
  user_name: string | null;
}

interface Task {
  id: string;
  field: string;
  title: string;
  company_name: string;
  manager_name: string;
  manager_role: string;
  brief: string;
  starter_work: string;
  evaluation_criteria: string;
}

function StatCard({ label, value, icon, color = '#888' }: { label: string; value: string | number; icon: string; color?: string }) {
  return (
    <div style={{ background: '#121216', border: '1px solid #262630', padding: '1.25rem', borderRadius: '12px', textAlign: 'center' }}>
      <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
      <p style={{ color: color, fontWeight: 'bold', fontSize: '1.75rem', margin: 0 }}>{value}</p>
      <p style={{ color: '#888', fontSize: '0.8rem', margin: '0.25rem 0 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
    </div>
  );
}

function SubmissionModal({ submission, task, onClose }: { submission: Submission; task: Task | null; onClose: () => void }) {
  const getScoreColor = (score: number | null) => {
    if (!score) return '#888';
    if (score >= 85) return '#2dd4bf';
    if (score >= 70) return '#d4a843';
    return '#f87171';
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.8)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        animation: 'fadeIn 0.2s ease',
      }}
      onClick={onClose}
    >
      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <div
        style={{
          background: '#121216',
          border: '1px solid #262630',
          borderRadius: '16px',
          maxWidth: '900px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          animation: 'slideUp 0.2s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1.5rem', borderBottom: '1px solid #222' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fff', margin: 0, fontFamily: 'var(--font-display, Syne)' }}>
              Candidate Submission
            </h2>
            <p style={{ color: '#888', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              {submission.user_name || submission.user_email.split('@')[0]} · {submission.user_email}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid #333',
              color: '#888',
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              fontSize: '1.25rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ×
          </button>
        </div>

        {/* Modal Content */}
        <div style={{ padding: '1.5rem' }}>
          {/* Score Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{
              background: getScoreColor(submission.ai_score),
              color: submission.ai_score && submission.ai_score >= 70 ? '#000' : '#fff',
              padding: '6px 16px',
              borderRadius: '999px',
              fontWeight: 'bold',
              fontSize: '1.1rem'
            }}>
              {submission.ai_score !== null ? submission.ai_score : 'Pending'}
            </span>
            {submission.ai_score !== null && (
              <span style={{ color: getScoreColor(submission.ai_score), fontWeight: '500' }}>
                {submission.ai_score >= 85 ? '🟢 Pass' : submission.ai_score >= 70 ? '🟡 Review' : '🔴 Below Threshold'}
              </span>
            )}
            <span style={{ color: '#888', fontSize: '0.85rem' }}>
              Submitted {new Date(submission.submitted_at).toLocaleString()}
            </span>
            {submission.time_spent_minutes && (
              <span style={{ color: '#888', fontSize: '0.85rem' }}>
                ⏱ {submission.time_spent_minutes} min
              </span>
            )}
          </div>

          {/* AI Feedback */}
          {submission.ai_feedback && (
            <div style={{ background: 'rgba(45, 212, 191, 0.08)', border: '1px solid rgba(45, 212, 191, 0.3)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.2rem' }}>🤖</span>
                <strong style={{ color: '#2dd4bf' }}>AI Evaluation</strong>
              </div>
              <p style={{ color: '#e5e5e5', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-wrap' }}>{submission.ai_feedback}</p>
            </div>
          )}

          {/* Candidate Answer */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '0.9rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Submitted Solution</h3>
            <div style={{ background: '#09090c', border: '1px solid #222', borderRadius: '10px', padding: '1.25rem', maxHeight: '400px', overflow: 'auto' }}>
              <pre style={{ color: '#e5e5e5', fontSize: '0.85rem', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono, monospace)' }}>
                {submission.answer}
              </pre>
            </div>
          </div>

          {/* Task Context */}
          {task && (
            <details style={{ borderTop: '1px solid #222', paddingTop: '1.5rem' }}>
              <summary style={{ cursor: 'pointer', color: '#2dd4bf', fontWeight: '500' }}>📋 View Original Problem Brief</summary>
              <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div style={{ background: '#09090c', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
                  <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '0.5rem' }}>Problem Statement</p>
                  <p style={{ color: '#e5e5e5', whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>{task.brief}</p>
                </div>
                <div style={{ background: '#09090c', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
                  <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '0.5rem' }}>Expected Outcome</p>
                  <p style={{ color: '#e5e5e5', whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>{task.evaluation_criteria}</p>
                </div>
              </div>
            </details>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #222' }}>
            <button
              onClick={() => {
                navigator.clipboard.writeText(submission.answer);
                alert('Solution copied to clipboard');
              }}
              style={{ background: '#1c1c24', color: '#fff', border: '1px solid #333', padding: '0.75rem 1.5rem', borderRadius: '8px', fontWeight: '500', cursor: 'pointer' }}
            >
              📋 Copy Solution
            </button>
            <a
              href={`mailto:${submission.user_email}?subject=Tryday: Your submission for ${task?.title || 'trial'}&body=Hi ${submission.user_name || 'there'},%0D%0A%0D%0AWe reviewed your submission for "${task?.title || 'the trial'}"...`}
              style={{ background: '#2dd4bf', color: '#000', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            >
              ✉️ Contact Candidate
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CandidatesPage({ params }: { params: Promise<{ taskId: string }> }) {
  const [task, setTask] = useState<Task | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'score' | 'date'>('score');
  const [filterStatus, setFilterStatus] = useState<'all' | 'passed' | 'pending'>('all');
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const supabase = createClient();
  const [taskId, setTaskId] = useState('');

  useEffect(() => {
    params.then(p => {
      setTaskId(p.taskId);
      loadData(p.taskId);
    });
  }, []);

  async function loadData(taskId: string) {
    try {
      // Load task details from partner_submissions (curated_task_id)
      const { data: taskData, error: taskError } = await supabase
        .from('partner_submissions')
        .select('*')
        .eq('curated_task_id', taskId)
        .single();

      if (taskError && taskError.code !== 'PGRST116') throw taskError;

      if (taskData) {
        setTask({
          id: taskData.curated_task_id || taskId,
          field: taskData.problem_type,
          title: taskData.problem_title,
          company_name: taskData.company_name,
          manager_name: taskData.contact_name,
          manager_role: 'Hiring Manager',
          brief: taskData.problem_description,
          starter_work: taskData.starter_template || '',
          evaluation_criteria: taskData.expected_outcome,
        });
      }

      // Load candidate submissions
      const { data: subData, error: subError } = await supabase
        .from('trial_submissions')
        .select('*')
        .eq('task_id', taskId)
        .order('submitted_at', { ascending: false });

      if (subError) throw subError;

      // Enrich with user info
      const enriched = await Promise.all(
        (subData || []).map(async (sub) => {
          const { data: userData } = await supabase.auth.admin.getUserById(sub.user_id);
          return {
            ...sub,
            user_email: userData?.user?.email || 'unknown',
            user_name: userData?.user?.user_metadata?.full_name || null,
          };
        })
      );

      setSubmissions(enriched);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredSubmissions = submissions.filter((sub) => {
    if (filterStatus === 'passed') return (sub.ai_score || 0) >= 85;
    if (filterStatus === 'pending') return (sub.ai_score || 0) < 85;
    return true;
  });

  const sortedSubmissions = [...filteredSubmissions].sort((a, b) => {
    if (sortBy === 'score') {
      return (b.ai_score || 0) - (a.ai_score || 0);
    }
    return new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime();
  });

  const getScoreColor = (score: number | null) => {
    if (!score) return '#888';
    if (score >= 85) return '#2dd4bf';
    if (score >= 70) return '#d4a843';
    return '#f87171';
  };

  const getScoreLabel = (score: number | null) => {
    if (!score) return 'Pending';
    if (score >= 85) return '🟢 Pass';
    if (score >= 70) return '🟡 Review';
    return '🔴 Below Threshold';
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', padding: '2rem 1rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', borderBottom: '1px solid #222', paddingBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <Link href="/partners/dashboard" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Dashboard</Link>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 'bold', color: '#fff', marginTop: '0.5rem', fontFamily: 'var(--font-display, Syne)' }}>
              👥 Candidate Pipeline
            </h1>
            <p style={{ color: '#888', marginTop: '0.25rem' }}>{task?.title || 'Loading...'}</p>
          </div>
          {task && (
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ background: '#1c1c24', color: '#2dd4bf', border: '1px solid #2a2a35', padding: '4px 12px', borderRadius: '4px', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                {task.field}
              </span>
              <span style={{ background: '#1c1c24', color: '#888', border: '1px solid #2a2a35', padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem' }}>
                {task.company_name}
              </span>
            </div>
          )}
        </header>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#f87171', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Loading candidates...</div>
        ) : task ? (
          <>
            {/* Task Summary Card */}
            <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Problem</p>
                  <p style={{ color: '#fff', fontWeight: '500' }}>{task.title}</p>
                </div>
                <div>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Manager</p>
                  <p style={{ color: '#fff', fontWeight: '500' }}>{task.manager_name} · {task.manager_role}</p>
                </div>
                <div>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Total Candidates</p>
                  <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.5rem' }}>{submissions.length}</p>
                </div>
                <div>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Passed (≥85)</p>
                  <p style={{ color: '#2dd4bf', fontWeight: 'bold', fontSize: '1.5rem' }}>
                    {submissions.filter(s => (s.ai_score || 0) >= 85).length}
                  </p>
                </div>
              </div>

              <details style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #222' }}>
                <summary style={{ cursor: 'pointer', color: '#2dd4bf', fontWeight: '500' }}>📋 View Problem Brief & Expected Outcome</summary>
                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                  <div style={{ background: '#09090c', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
                    <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '0.5rem' }}>Problem Statement</p>
                    <p style={{ color: '#e5e5e5', whiteSpace: 'pre-wrap', fontSize: '0.9rem' }}>{task.brief}</p>
                  </div>
                  <div style={{ background: '#09090c', padding: '1rem', borderRadius: '8px', border: '1px solid #222' }}>
                    <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '0.5rem' }}>Expected Outcome</p>
                    <p style={{ color: '#e5e5e5', whiteSpace: 'pre-wrap', fontSize: '0.9rem' }}>{task.evaluation_criteria}</p>
                  </div>
                  {task.starter_work && (
                    <div style={{ background: '#09090c', padding: '1rem', borderRadius: '8px', border: '1px solid #222', gridColumn: '1 / -1' }}>
                      <p style={{ color: '#888', fontSize: '0.75rem', marginBottom: '0.5rem' }}>Starter Template</p>
                      <pre style={{ color: '#38bdf8', fontSize: '0.8rem', overflow: 'auto', maxHeight: '200px', whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{task.starter_work}</pre>
                    </div>
                  )}
                </div>
              </details>
            </div>

            {/* Filters & Sort */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['all', 'passed', 'pending'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterStatus(f as any)}
                    style={{
                      background: filterStatus === f ? '#2dd4bf' : '#1c1c24',
                      color: filterStatus === f ? '#000' : '#fff',
                      border: '1px solid #333',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: filterStatus === f ? 'bold' : '500',
                      cursor: 'pointer',
                    }}
                  >
                    {f === 'all' ? 'All' : f === 'passed' ? '✅ Passed' : '⏳ Pending'}
                  </button>
                ))}
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ color: '#888', fontSize: '0.85rem' }}>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  style={{ background: '#09090c', border: '1px solid #333', borderRadius: '6px', padding: '0.5rem 1rem', color: '#fff', fontSize: '0.85rem' }}
                >
                  <option value="score">Score (High → Low)</option>
                  <option value="date">Newest First</option>
                </select>
              </div>
            </div>

            {/* Candidates Table */}
            <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', overflow: 'hidden' }}>
              {sortedSubmissions.length === 0 ? (
                <div style={{ padding: '4rem', textAlign: 'center', color: '#888' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div>
                  <h3 style={{ marginBottom: '0.5rem' }}>No candidates yet</h3>
                  <p>Candidates will appear here once they submit solutions for this trial.</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#18181f', borderBottom: '1px solid #262630', color: '#a1a1aa' }}>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Candidate</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Score</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Status</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Submitted</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Time Spent</th>
                      <th style={{ padding: '14px 16px', textAlign: 'left' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedSubmissions.map((sub) => (
                      <tr key={sub.id} style={{ borderBottom: '1px solid #1c1c24' }}>
                        <td style={{ padding: '14px 16px' }}>
                          <div>
                            <p style={{ fontWeight: '500', color: '#fff', margin: 0 }}>
                              {sub.user_name || sub.user_email.split('@')[0]}
                            </p>
                            <p style={{ fontSize: '0.8rem', color: '#888', margin: '4px 0 0' }}>{sub.user_email}</p>
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{
                              background: getScoreColor(sub.ai_score),
                              color: sub.ai_score && sub.ai_score >= 70 ? '#000' : '#fff',
                              padding: '2px 10px',
                              borderRadius: '999px',
                              fontWeight: 'bold',
                              fontSize: '0.9rem'
                            }}>
                              {sub.ai_score !== null ? sub.ai_score : '—'}
                            </span>
                            {sub.ai_score !== null && (
                              <span style={{ fontSize: '0.75rem', color: '#888' }}>/ 100</span>
                            )}
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ color: getScoreColor(sub.ai_score), fontWeight: '500', fontSize: '0.85rem' }}>
                            {getScoreLabel(sub.ai_score)}
                          </span>
                        </td>
                        <td style={{ padding: '14px 16px', color: '#888', fontSize: '0.85rem' }}>
                          {new Date(sub.submitted_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </td>
                        <td style={{ padding: '14px 16px', color: '#888', fontSize: '0.85rem' }}>
                          {sub.time_spent_minutes ? `${sub.time_spent_minutes} min` : '—'}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <button
                            onClick={() => setSelectedSubmission(sub)}
                            style={{
                              background: '#2dd4bf',
                              color: '#000',
                              border: 'none',
                              padding: '6px 12px',
                              borderRadius: '6px',
                              fontSize: '0.8rem',
                              fontWeight: 'bold',
                              cursor: 'pointer'
                            }}
                          >
                            View Work
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Summary Stats */}
            <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <StatCard label="Total Submissions" value={submissions.length} icon="📊" />
              <StatCard label="Passed (≥85)" value={submissions.filter(s => (s.ai_score || 0) >= 85).length} icon="✅" color="#2dd4bf" />
              <StatCard label="Needs Review" value={submissions.filter(s => s.ai_score && s.ai_score < 85 && s.ai_score >= 70).length} icon="🟡" color="#d4a843" />
              <StatCard label="Below Threshold" value={submissions.filter(s => s.ai_score && s.ai_score < 70).length} icon="🔴" color="#f87171" />
              <StatCard label="Pending AI Review" value={submissions.filter(s => !s.ai_score).length} icon="⏳" color="#38bdf8" />
              <StatCard label="Avg Score" value={submissions.filter(s => s.ai_score).length > 0
                ? Math.round(submissions.filter(s => s.ai_score).reduce((a, b) => a + (b.ai_score || 0), 0) / submissions.filter(s => s.ai_score).length)
                : '—'} icon="📈" />
            </div>
          </>
        ) : (
          <div style={{ background: '#121216', border: '1px solid #262630', padding: '4rem', borderRadius: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>Task Not Found</h2>
            <p style={{ color: '#888', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
              This trial hasn't been published yet or doesn't exist. Candidates can only be viewed for published trials.
            </p>
            <Link href="/partners/dashboard" style={{ background: '#2dd4bf', color: '#000', padding: '0.85rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}>
              Back to Dashboard
            </Link>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2rem', color: '#6b7280', fontSize: '0.85rem' }}>
          Questions? Email <a href="mailto:partners@tryday.io" style={{ color: '#2dd4bf' }}>partners@tryday.io</a>
        </div>
      </div>

      {/* Submission Modal */}
      {selectedSubmission && (
        <SubmissionModal
          submission={selectedSubmission}
          task={task}
          onClose={() => setSelectedSubmission(null)}
        />
      )}
    </div>
  );
}