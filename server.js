import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const STATS_FILE = path.join(__dirname, 'usage-log.json');

app.use(cors());
app.use(express.json());

function readStats() {
  try {
    if (fs.existsSync(STATS_FILE)) {
      return JSON.parse(fs.readFileSync(STATS_FILE, 'utf8'));
    }
  } catch {
    // ignore
  }
  return { totalGenerations: 0, byLanguage: {}, recent: [] };
}

function recordUsage(entry) {
  const stats = readStats();
  stats.totalGenerations += 1;
  const langKey = entry.lang || 'en';
  stats.byLanguage[langKey] = (stats.byLanguage[langKey] || 0) + 1;
  stats.recent.unshift({
    at: new Date().toISOString(),
    name: entry.name || 'Guest',
    place: entry.place || '',
    lang: langKey,
    mode: entry.mode || 'built-in',
  });
  stats.recent = stats.recent.slice(0, 100);
  try {
    fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2));
  } catch {
    // ignore on read-only fs
  }
}

app.post('/api/track', (req, res) => {
  recordUsage(req.body || {});
  res.json({ ok: true });
});

app.get('/api/stats', (_req, res) => {
  res.json(readStats());
});

const LANG_LABEL = {
  en: 'English',
  hi: 'Hindi (हिन्दी in Devanagari script)',
  ta: 'Tamil (தமிழ் in Tamil script)',
  te: 'Telugu (తెలుగు in Telugu script)',
};

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    model: 'gemini-2.5-flash',
  });
});

app.post('/api/gemini-astro', async (req, res) => {
  const { birth, report, lang = 'en', apiKey } = req.body || {};
  const resolvedKey = (apiKey && String(apiKey).trim()) || process.env.GEMINI_API_KEY;

  if (!resolvedKey) {
    return res.status(400).json({
      error: 'GEMINI_API_KEY is not set. Add it to .env or paste a free Google AI Studio key in AI Settings.',
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: resolvedKey });

    const prompt = `You are an expert Vedic Jyotish astrologer (Lahiri Ayanamsa, Whole Sign Houses) and numerologist.

Birth Details:
- Name: ${birth?.name || 'User'}
- Date of Birth: ${birth?.dob}
- Time of Birth: ${birth?.tobUnknown ? 'Unknown (use 12:00 PM)' : birth?.tob}
- Place of Birth: ${birth?.place}

Calculated Baseline (verify and refine if needed for Lahiri Sidereal Kundli):
- Ascendant signIndex (0=Aries/Mesha .. 11=Pisces/Meena): ${report?.ascendantIndex}
- Moon signIndex: ${report?.moonSignIndex}
- Numerology: Mulank=${report?.lifePath}, Bhagyank=${report?.destinyNumber}, 2026 Personal Year=${report?.personalYear2026}, 2027 Personal Year=${report?.personalYear2027}

Return ONLY valid JSON matching this exact schema (no markdown code fences):
{
  "ascendantIndex": <integer 0..11>,
  "moonSignIndex": <integer 0..11>,
  "planets": [
    { "id": "sun", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "moon", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "mars", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "mercury", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "jupiter", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "venus", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "saturn", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "rahu", "signIndex": <0..11>, "degree": <0..29.9> },
    { "id": "ketu", "signIndex": <0..11>, "degree": <0..29.9> }
  ],
  "summary": "<A rich, well-structured 550 to 850 word 2027 prediction summary written in ${LANG_LABEL[lang] || 'English'}. Include numbered sections: 1. Birth Chart & Graha Placements, 2. 2026 vs 2027 Comparison, 3. Career & Finance in 2027, 4. Love & Relationships, 5. Health & Mindset, 6. Numerology, Lucky Colors & Q1-Q4 2027 Planning.>"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.text || '';
    const parsed = JSON.parse(rawText);
    return res.json(parsed);
  } catch (err) {
    console.error('Gemini backend error:', err);
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Gemini generation failed',
    });
  }
});

// Serve built Vite frontend in production
app.use(express.static(path.join(__dirname, 'dist')));
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Nakshatra 2027 backend running on http://localhost:${PORT}`);
});
