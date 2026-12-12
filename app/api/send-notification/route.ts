import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/send-notification
 * Transactional email notification dispatcher.
 * Currently logs the notification payload (dev-safe queue).
 * Wire this to Resend / SendGrid by adding an API key env var and
 * replacing the console.log with a fetch to the provider.
 *
 * Trigger types:
 *  - 'welcome'       : new waitlist signup
 *  - 'score_published': trial evaluated and score live
 *  - 'new_trial_drop' : a new company trial launched
 */
export async function POST(req: NextRequest) {
  try {
    const { to, trigger, meta } = await req.json();

    if (!to || !trigger) {
      return NextResponse.json({ error: 'Missing `to` or `trigger`' }, { status: 400 });
    }

    const templates: Record<string, { subject: string; body: string }> = {
      welcome: {
        subject: 'Welcome to Tryday — your first trial is free',
        body: `Hi there!\n\nYou're on the Tryday waitlist. Your first career trial is completely free — pick Finance, Coding or Marketing and find out what the work actually feels like.\n\n— The Tryday Team`,
      },
      score_published: {
        subject: `Your trial score is live: ${meta?.score ?? '—'}/100`,
        body: `Your submission for "${meta?.taskTitle ?? 'your trial'}" has been reviewed.\n\nScore: ${meta?.score ?? '—'}/100\nArchetype unlocked: ${meta?.archetype ?? 'Explorer'}\n\nView your full Fit Report on Tryday.`,
      },
      new_trial_drop: {
        subject: `New company trial just dropped: ${meta?.taskTitle ?? 'A fresh challenge'}`,
        body: `A new trial from a real company is live on Tryday. Spots for the top-10 leaderboard are open — be among the first to attempt it.`,
      },
    };

    const template = templates[trigger];
    if (!template) {
      return NextResponse.json({ error: `Unknown trigger '${trigger}'` }, { status: 400 });
    }

    // TODO: replace with real provider call, e.g.:
    // await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ from: 'hello@tryday.io', to, subject: template.subject, text: template.body }),
    // });
    console.log(`[tryday:email] -> ${to} (${trigger}): ${template.subject}`);

    return NextResponse.json({ queued: true, trigger, subject: template.subject });
  } catch (err) {
    console.error('Notification dispatch error:', err);
    return NextResponse.json({ error: 'Dispatch failed' }, { status: 500 });
  }
}
