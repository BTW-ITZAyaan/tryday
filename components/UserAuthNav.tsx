'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function UserAuthNav() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    }
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setDropdownOpen(false);
    window.location.reload();
  };

  if (loading) {
    return <span style={{ fontSize: '0.8rem', color: '#666' }}>...</span>;
  }

  if (!user) {
    return (
      <button
        onClick={handleGoogleLogin}
        className="btn btn-primary btn-sm magnetic"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
        </svg>
        Sign in with Google
      </button>
    );
  }

  const email = user.email || 'User';
  const initial = email[0].toUpperCase();

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#18181f',
          border: '1px solid #333',
          borderRadius: '20px',
          padding: '4px 12px 4px 4px',
          color: '#f3f4f6',
          cursor: 'pointer',
          fontSize: '0.85rem'
        }}
      >
        <span style={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          background: '#2dd4bf',
          color: '#000',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.75rem'
        }}>
          {initial}
        </span>
        <span style={{ maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.85rem' }}>
          {email}
        </span>
        <span style={{ fontSize: '0.7rem', color: '#888' }}>▼</span>
      </button>

      {dropdownOpen && (
        <div style={{
          position: 'absolute',
          right: 0,
          top: '115%',
          background: '#121216',
          border: '1px solid #2a2a35',
          borderRadius: '10px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          width: '220px',
          zIndex: 100,
          padding: '8px 0',
          animation: 'fadeIn 0.15s ease-out'
        }}>
          <div style={{ padding: '8px 14px', borderBottom: '1px solid #222', fontSize: '0.75rem', color: '#888' }}>
            Connected Account<br />
            <strong style={{ color: '#fff', fontSize: '0.8rem', wordBreak: 'break-all' }}>{email}</strong>
          </div>
          <a
            href="/admin"
            style={{
              display: 'block',
              padding: '10px 14px',
              color: '#2dd4bf',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: '500',
              borderBottom: '1px solid #1a1a22'
            }}
          >
            🛡️ Admin Dashboard
          </a>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              textAlign: 'left',
              background: 'none',
              border: 'none',
              padding: '10px 14px',
              color: '#f87171',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: '500'
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
