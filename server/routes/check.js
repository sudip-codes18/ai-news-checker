import express from 'express';
import { extractArticleText } from '../services/scraper.js';
import { analyzeWithAI } from '../services/aiService.js';
import Report from '../models/Report.js';

const router = express.Router();

// POST /api/check
router.post('/check', async (req, res) => {
  try {
    const { text, url } = req.body;
    let articleText = text;

    if (url && !text) {
      articleText = await extractArticleText(url);
    }

    if (!articleText || articleText.trim().length === 0) {
      return res.status(400).json({ error: 'Please provide either article text or a URL.' });
    }

    const analysis = await analyzeWithAI(articleText);

    // Save to MongoDB (ignore errors if DB is offline)
    try {
      await Report.create({
        originalText: articleText.slice(0, 1000),
        sourceUrl: url || null,
        verdict: analysis.verdict,
        title: analysis.title,
        blurb: analysis.blurb,
        claimRows: analysis.claimRows || [],
        flagRows: analysis.flagRows || [],
        results: analysis.results || [],
        sourceCount: analysis.sourceCount || 0,
      });
    } catch (dbErr) {
      console.warn('MongoDB save skipped (DB may be offline):', dbErr.message);
    }

    return res.json(analysis);
  } catch (err) {
    console.error('Error checking content:', err);
    return res.status(500).json({ error: err.message || 'Server error while checking article.' });
  }
});

// GET /api/history (optional)
router.get('/history', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 }).limit(10);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

export default router;