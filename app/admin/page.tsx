'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const { data, error } = await supabase
          .from('trial_submissions')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          setError(error.message);
        } else {
          setSubmissions(data || []);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (authed) {
      fetchSubmissions();
    }
  }, [authed, supabase]);

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <div style={{ background: '#121216', border: '1px solid #262630', padding: '2.5rem', borderRadius: '12px', width: '100%', maxWidth: '400px' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Admin Access</h2>
          <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Enter admin password to view trial submissions.</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === 'tryday2026' || password === 'admin') {
              setAuthed(true);
            } else {
              alert('Incorrect password (hint: tryday2026)');
            }
          }}>
            <input
              type="password"
              placeholder="Admin password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', background: '#09090c', border: '1px solid #333', borderRadius: '8px', color: '#fff', marginBottom: '1rem', outline: 'none' }}
            />
            <button
              type="submit"
              style={{ width: '100%', padding: '0.75rem', background: '#2dd4bf', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Access Admin Dashboard
            </button>
          </form>
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <Link href="/" style={{ color: '#888', fontSize: '0.85rem', textDecoration: 'none' }}>← Back to Tryday Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#f3f4f6', padding: '2rem 1rem', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #222', paddingBottom: '1rem' }}>
          <div>
            <Link href="/" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem' }}>← Back to Tryday</Link>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff', marginTop: '0.2rem' }}>
              🛡️ Tryday Admin Dashboard
            </h1>
          </div>
          <span style={{ background: '#042f2e', color: '#2dd4bf', border: '1px solid #115e59', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '500' }}>
            Total Submissions: {submissions.length}
          </span>
        </div>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#f87171', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            Supabase Notice: {error} <br />
            <small style={{ opacity: 0.8 }}>Note: If the `trial_submissions` table has not been created yet in your Supabase SQL Editor, run the setup query provided earlier.</small>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Loading submissions...</div>
        ) : submissions.length === 0 ? (
          <div style={{ background: '#121216', border: '1px solid #262630', padding: '3rem', borderRadius: '12px', textAlign: 'center', color: '#888' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>No trial submissions recorded yet.</p>
            <p style={{ fontSize: '0.85rem' }}>When users complete trials on <a href="/" style={{ color: '#2dd4bf' }}>tryday-trials.vercel.app</a>, their submissions will appear here instantly.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto', background: '#121216', border: '1px solid #262630', borderRadius: '12px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: '#18181f', borderBottom: '1px solid #262630', color: '#a1a1aa' }}>
                  <th style={{ padding: '12px 16px' }}>Time</th>
                  <th style={{ padding: '12px 16px' }}>User Email</th>
                  <th style={{ padding: '12px 16px' }}>Task ID</th>
                  <th style={{ padding: '12px 16px' }}>Score</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px' }}>Notes / Content</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub, idx) => (
                  <tr key={sub.id || idx} style={{ borderBottom: '1px solid #1c1c24' }}>
                    <td style={{ padding: '12px 16px', color: '#888', whiteSpace: 'nowrap' }}>
                      {new Date(sub.created_at).toLocaleString()}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#fff', fontWeight: '500' }}>
                      {sub.user_email || 'Anonymous'}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#2dd4bf', fontFamily: 'monospace' }}>
                      {sub.task_id}
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 'bold' }}>
                      {sub.score} / 100
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: '#042f2e', color: '#2dd4bf', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem' }}>
                        {sub.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', maxWidth: '300px' }}>
                      <div style={{ color: '#d1d5db', fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={sub.notes || sub.content}>
                        {sub.notes || sub.content || '(No notes)'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
