import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/ai-agent
 * Real AI Career Agent endpoint - integrates with Anthropic Claude API
 * Falls back to heuristic responses if API key not configured
 */
export async function POST(req: NextRequest) {
  try {
    const { mode, userMessage, userArchetype, completedTrials } = await req.json();

    if (!userMessage || !mode) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const context = `Archetype: ${userArchetype}. Completed trials: ${completedTrials.join(', ') || 'none'}.`;

    // System prompts for each mode
    const systemPrompts: Record<string, string> = {
      career_coach: `You are Tryday's AI Career Coach. You have access to the user's trial history, scores, and career archetype.
Give personalized, actionable career advice. Be encouraging but honest. Reference specific trials they've done. Keep responses concise (2-3 paragraphs max).`,
      trial_mentor: `You are an expert mentor for Tryday trials. You know every trial's brief, twist, and evaluation criteria.
Help users without giving away answers — ask guiding questions, point to relevant sections of the brief. Be specific and practical.`,
      skill_builder: `You are a skill development coach. Help users identify gaps and create micro-learning plans based on their archetype.
Suggest specific resources, practice exercises, and next trials. Be concrete with time estimates and actionable steps.`,
    };

    const systemPrompt = systemPrompts[mode] || systemPrompts.career_coach;

    // Try to use Anthropic API if available
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      try {
        const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-3-5-haiku-20241022',
            max_tokens: 500,
            system: `${systemPrompt}\n\nUser context: ${context}`,
            messages: [
              { role: 'user', content: userMessage }
            ],
          }),
        });

        if (anthropicResponse.ok) {
          const data = await anthropicResponse.json();
          const reply = data.content[0]?.text || '';
          return NextResponse.json({ reply, source: 'claude' });
        } else {
          console.warn('Anthropic API error:', await anthropicResponse.text());
        }
      } catch (apiErr) {
        console.warn('Anthropic API call failed, falling back to heuristics:', apiErr);
      }
    }

    // Fallback: Heuristic responses (same as before)
    const reply = generateFallbackResponse(mode, userMessage, context);
    return NextResponse.json({ reply, source: 'heuristic' });

  } catch (err) {
    console.error('AI Agent error:', err);
    return NextResponse.json({ error: 'Agent failed' }, { status: 500 });
  }
}

function generateFallbackResponse(mode: string, query: string, ctx: string): string {
  const q = query.toLowerCase();

  if (mode === 'career_coach') {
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

  if (mode === 'trial_mentor') {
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

  // skill_builder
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