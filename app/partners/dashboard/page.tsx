'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';

interface Submission {
  id: string;
  company_name: string;
  problem_type: string;
  problem_title: string;
  status: string;
  curated_task_id: string | null;
  created_at: string;
  candidate_count?: number;
}

export default function PartnerDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    async function loadSubmissions() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setError('Please sign in to view your dashboard');
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('partner_submissions')
          .select('*')
          .eq('contact_email', user.email)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Get candidate counts for published tasks
        const submissionsWithCounts = await Promise.all(
          (data || []).map(async (sub) => {
            if (sub.curated_task_id) {
              const { count } = await supabase
                .from('trial_submissions')
                .select('*', { count: 'exact', head: true })
                .eq('task_id', sub.curated_task_id);
              return { ...sub, candidate_count: count || 0 };
            }
            return { ...sub, candidate_count: 0 };
          })
        );

        setSubmissions(submissionsWithCounts);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadSubmissions();
  }, [supabase]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return '#2dd4bf';
      case 'curating': return '#d4a843';
      case 'pending_review': return '#38bdf8';
      case 'rejected': return '#f87171';
      default: return '#888';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'published': return '🟢 Live - Candidates Active';
      case 'curating': return '🟡 Being Curated';
      case 'pending_review': return '🔵 Under Review';
      case 'rejected': return '🔴 Not Suitable';
      default: return status;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', padding: '2rem 1rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #222', paddingBottom: '1rem' }}>
          <div>
            <Link href="/" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Tryday</Link>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 'bold', color: '#fff', marginTop: '0.5rem', fontFamily: 'var(--font-display, Syne)' }}>
              🏢 Partner Dashboard
            </h1>
            <p style={{ color: '#888', marginTop: '0.25rem' }}>Track your submitted problems and candidate pipeline</p>
          </div>
          <Link href="/partners" style={{ background: '#2dd4bf', color: '#000', padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
            + Submit New Problem
          </Link>
        </header>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#f87171', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Loading dashboard...</div>
        ) : submissions.length === 0 ? (
          <div style={{ background: '#121216', border: '1px solid #262630', padding: '4rem', borderRadius: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>No Submissions Yet</h2>
            <p style={{ color: '#888', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
              Submit your first real problem and watch candidates solve it. Free pilot for early partners.
            </p>
            <Link href="/partners" style={{ background: '#2dd4bf', color: '#000', padding: '0.85rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}>
              Submit a Problem →
            </Link>
          </div>
        ) : (
          <div style={{ background: '#121216', border: '1px solid #262630', borderRadius: '16px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#18181f', borderBottom: '1px solid #262630', color: '#a1a1aa' }}>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Problem</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Type</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Candidates</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Submitted</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id} style={{ borderBottom: '1px solid #1c1c24' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div>
                        <p style={{ fontWeight: '500', color: '#fff', margin: 0 }}>{sub.problem_title}</p>
                        <p style={{ fontSize: '0.8rem', color: '#888', margin: '4px 0 0' }}>{sub.company_name}</p>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: '#1c1c24', color: '#2dd4bf', border: '1px solid #2a2a35', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', textTransform: 'capitalize' }}>
                        {sub.problem_type}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ color: getStatusColor(sub.status), fontWeight: '500', fontSize: '0.85rem' }}>
                        {getStatusLabel(sub.status)}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 'bold', color: sub.candidate_count && sub.candidate_count > 0 ? '#2dd4bf' : '#888' }}>
                      {sub.candidate_count || 0}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#888', fontSize: '0.85rem' }}>
                      {new Date(sub.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      {sub.curated_task_id && sub.status === 'published' ? (
                        <Link
                          href={`/employers/candidates/${sub.curated_task_id}`}
                          style={{ background: '#2dd4bf', color: '#000', padding: '6px 12px', borderRadius: '6px', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 'bold' }}
                        >
                          View Candidates
                        </Link>
                      ) : sub.status === 'curating' ? (
                        <span style={{ color: '#d4a843', fontSize: '0.85rem' }}>Curating...</span>
                      ) : (
                        <span style={{ color: '#888', fontSize: '0.85rem' }}>Pending review</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2rem', color: '#6b7280', fontSize: '0.85rem' }}>
          Questions? Email <a href="mailto:partners@tryday.io" style={{ color: '#2dd4bf' }}>partners@tryday.io</a>
        </div>
      </div>
    </div>
  );
}