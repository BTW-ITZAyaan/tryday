import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      companyName,
      contactName,
      contactEmail,
      companySize,
      industry,
      problemType,
      problemTitle,
      problemDescription,
      starterTemplate,
      expectedOutcome,
      anonymizationConsent,
      followUpConsent,
    } = body;

    // Validate required fields
    if (!companyName || !contactName || !contactEmail || !problemType || !problemTitle || !problemDescription || !expectedOutcome) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!anonymizationConsent) {
      return NextResponse.json({ error: 'Anonymization consent is required' }, { status: 400 });
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Store in Supabase
    const { data, error } = await supabase
      .from('partner_submissions')
      .insert({
        company_name: companyName,
        contact_name: contactName,
        contact_email: contactEmail,
        company_size: companySize,
        industry,
        problem_type: problemType,
        problem_title: problemTitle,
        problem_description: problemDescription,
        starter_template: starterTemplate,
        expected_outcome: expectedOutcome,
        anonymization_consent: anonymizationConsent,
        follow_up_consent: followUpConsent,
        status: 'pending_review',
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: 'Failed to save submission' }, { status: 500 });
    }

    // Send notification email (non-blocking)
    fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/send-notification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        trigger: 'partner_submission',
        meta: {
          companyName,
          contactName,
          contactEmail,
          problemType,
          problemTitle,
          submissionId: data.id,
        },
      }),
    }).catch(() => {});

    return NextResponse.json({ success: true, submissionId: data.id });
  } catch (err) {
    console.error('Partner submit error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}