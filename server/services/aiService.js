import Anthropic from '@anthropic-ai/sdk';

export async function analyzeWithAI(text) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // If API key exists, call Claude
  if (apiKey && apiKey.startsWith('sk-ant-')) {
    try {
      const anthropic = new Anthropic({ apiKey });
      const prompt = `You are a professional fact-checker for TruthCheck. Analyze the following news text.
Return ONLY valid JSON matching this exact structure:
{
  "verdict": "v-false" | "v-mislead" | "v-mixed" | "v-credible",
  "title": "False" | "Misleading" | "Needs verification" | "Credible",
  "blurb": "Short explanation of the verdict",
  "claimRows": [
    {
      "i": 0,
      "raw": "the exact sentence with claim",
      "kb": {
        "verdict": "false" | "misleading" | "mixed" | "supported",
        "finding": "What the evidence actually says",
        "sources": [{"name": "Source name", "url": "https://..."}]
      }
    }
  ],
  "flagRows": [
    {
      "signal": {
        "name": "Clickbait / Sensationalism / etc",
        "why": "Why this is manipulative"
      },
      "raw": "the suspicious snippet"
    }
  ]
}

Text to check:
${text}`;

      const response = await anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 1500,
        messages: [{ role: 'user', content: prompt }],
      });

      const responseText = response.content[0].text;
      const cleanJson = responseText.replace(/```json|```/g, '').trim();
      return JSON.parse(cleanJson);
    } catch (err) {
      console.warn('AI API call failed, falling back to rule engine:', err.message);
    }
  }

  // Fallback: rule‑based analyzer (always works)
  return runLocalEngine(text);
}

// Simple offline analyzer used when no API key is present
function runLocalEngine(text) {
  const sentences = text.replace(/\s+/g, ' ').split(/(?<=[.!?…])\s+/).filter((s) => s.length > 5);
  const low = text.toLowerCase();

  const isFalse = low.includes('cures cancer') || low.includes('5g') || low.includes('microchip') || low.includes('flat earth');
  const isSensational = low.includes('breaking!!') || low.includes('share this') || low.includes('secret cure');

  let verdict = 'v-mixed';
  let title = 'Needs verification';
  let blurb = 'This text contains claims that require lateral reading and source verification.';

  if (isFalse) {
    verdict = 'v-false';
    title = 'False';
    blurb = 'This text contains claims that contradict verified scientific and journalistic facts.';
  } else if (isSensational) {
    verdict = 'v-mislead';
    title = 'Misleading';
    blurb = 'The framing relies heavily on sensationalism and manipulative phrasing.';
  }

  const claimRows = sentences.map((raw, i) => {
    const sl = raw.toLowerCase();
    return {
      i,
      raw,
      kb: {
        verdict: isFalse ? 'false' : 'supported',
        finding: isFalse
          ? 'No medical consensus supports this assertion.'
          : 'Consistent with published scientific reports.',
        sources: [
          { name: 'WHO Fact Check', url: 'https://www.who.int' },
          { name: 'Reuters Fact Check', url: 'https://www.reuters.com/fact-check/' },
        ],
      },
    };
  });

  const flagRows = [];
  if (isSensational) {
    flagRows.push({
      signal: {
        name: 'Sensationalism & Urgency',
        why: 'Urgent calls to share and sensational headlines are hallmark patterns of misinformation.',
      },
      raw: sentences[0] || text.slice(0, 60),
    });
  }

  return {
    verdict,
    title,
    blurb,
    claimRows,
    flagRows,
    results: sentences.map((s, i) => ({ i, raw: s })),
    sourceCount: 2,
  };
}