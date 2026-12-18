import axios from 'axios';
import * as cheerio from 'cheerio';

export async function extractArticleText(url) {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      timeout: 10000,
    });

    const $ = cheerio.load(response.data);

    // Remove script, style, nav, footer, header, ads, etc.
    $('script, style, nav, footer, header, aside, .ad, .ads, .advertisement').remove();

    // Try to get article content from <article> tag first
    let articleText = $('article').text();

    // If not found, collect paragraphs
    if (!articleText || articleText.trim().length < 100) {
      const paragraphs = [];
      $('p').each((_, el) => {
        const t = $(el).text().trim();
        if (t.length > 30) paragraphs.push(t);
      });
      articleText = paragraphs.join('\n\n');
    }

    if (!articleText || articleText.trim().length < 50) {
      throw new Error('Could not extract readable text from this URL.');
    }

    return articleText.trim();
  } catch (error) {
    throw new Error(`Failed to read article: ${error.message}`);
  }
}