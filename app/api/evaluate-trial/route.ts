import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/evaluate-trial
 * Intelligent trial evaluator. Currently uses a heuristic rubric-based scorer that
 * inspects the submission content. This route is designed to be swapped to a live
 * LLM call (Claude / GPT) by replacing the heuristic body with an API request.
 */
export async function POST(req: NextRequest) {
  try {
    const { taskId, content, taskType } = await req.json();

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Missing submission content' }, { status: 400 });
    }

    const normalized = content.toLowerCase();
    const words = normalized.split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    // --- Heuristic Scoring Rubric ---
    let score = 0;
    const strengths: string[] = [];
    const improvements: string[] = [];

    // Signal 1: Effort / Depth
    if (wordCount >= 40) {
      score += 25;
      strengths.push('Thorough explanation with substantial detail');
    } else if (wordCount >= 15) {
      score += 15;
      improvements.push('Consider adding more detail to your reasoning');
    } else {
      improvements.push('Your explanation is quite brief — walk through your reasoning step by step');
    }

    // Signal 2: Task-specific domain keywords
    const keywordMap: Record<string, string[]> = {
      finance: ['total', 'invoice', 'quantity', 'price', 'line', 'reconcile', 'discrepancy', 'budget', 'audit', 'amount', 'sum'],
      coding: ['bug', 'fix', 'discount', 'total', 'loop', 'edge', 'case', 'zero', 'negative', 'condition', 'refactor', 'test'],
      marketing: ['audience', 'campaign', 'roi', 'budget', 'channel', 'conversion', 'target', 'allocate', 'creative', 'engagement'],
    };

    const domainKeywords = keywordMap[taskType] || keywordMap.finance;
    const matchedKeywords = domainKeywords.filter((kw) => normalized.includes(kw));

    if (matchedKeywords.length >= 4) {
      score += 40;
      strengths.push(`Strong domain vocabulary — used ${matchedKeywords.length} relevant industry terms`);
    } else if (matchedKeywords.length >= 2) {
      score += 25;
      improvements.push('Try incorporating more precise domain terminology');
    } else {
      improvements.push('Reference the specific data fields and constraints mentioned in the brief');
    }

    // Signal 3: Structured reasoning markers
    const reasoningMarkers = ['because', 'therefore', 'first', 'then', 'however', 'which means', 'as a result', 'step'];
    const matchedReasoning = reasoningMarkers.filter((m) => normalized.includes(m));
    if (matchedReasoning.length >= 2) {
      score += 20;
      strengths.push('Clear logical structure connecting observations to conclusions');
    } else {
      improvements.push('Use connective reasoning (e.g. "because", "therefore") to show your logic');
    }

    // Signal 4: Identifies the core issue
    const issueMarkers = ['mistake', 'error', 'wrong', 'incorrect', 'issue', 'problem', 'bug', 'discrepancy'];
    if (issueMarkers.some((m) => normalized.includes(m))) {
      score += 15;
      strengths.push('Explicitly identified the core issue');
    } else {
      improvements.push('Clearly state what the exact error or mistake was');
    }

    score = Math.min(100, score);

    // Build manager-style feedback
    const feedback = `Manager Review: You scored ${score}/100.\n\n` +
      (strengths.length ? `What worked well:\n${strengths.map((s) => `• ${s}`).join('\n')}\n\n` : '') +
      (improvements.length ? `Areas to improve:\n${improvements.map((s) => `• ${s}`).join('\n')}` : 'Excellent work — nothing to flag.');

    return NextResponse.json({
      score,
      passed: score >= 60,
      strengths,
      improvements,
      feedback,
      evaluator: 'tryday-rubric-v1',
    });
  } catch (err) {
    console.error('Trial evaluation error:', err);
    return NextResponse.json({ error: 'Evaluation failed' }, { status: 500 });
  }
}
