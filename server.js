import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import Database from 'better-sqlite3';
import nodemailer from 'nodemailer';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// --- SQLite Usage Database ---
const DB_PATH = path.join(__dirname, 'astro_usage.db');
const db = new Database(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS usage_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    date_ist TEXT NOT NULL,
    name TEXT,
    dob TEXT,
    place TEXT,
    lang TEXT,
    mode TEXT
  )
`);

function getIstDateString() {
  return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

function getIstTimestampString() {
  return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' IST';
}

function getStatsSummary() {
  const today = getIstDateString();
  const totalRow = db.prepare('SELECT COUNT(*) as cnt FROM usage_events').get();
  const todayRow = db.prepare('SELECT COUNT(*) as cnt FROM usage_events WHERE date_ist = ?').get(today);
  const daily = db
    .prepare('SELECT date_ist as date, COUNT(*) as count FROM usage_events GROUP BY date_ist ORDER BY date_ist DESC LIMIT 14')
    .all();
  const byLang = db
    .prepare('SELECT lang, COUNT(*) as count FROM usage_events GROUP BY lang')
    .all();
  const recent = db
    .prepare('SELECT id, created_at, date_ist, name, dob, place, lang, mode FROM usage_events ORDER BY id DESC LIMIT 50')
    .all();

  return {
    todayDate: today,
    todayCount: todayRow?.cnt || 0,
    totalCount: totalRow?.cnt || 0,
    daily,
    byLanguage: Object.fromEntries(byLang.map((r) => [r.lang || 'en', r.count])),
    recent,
  };
}

// --- Email Notification Helper (Gmail SMTP) ---
function createMailer() {
  const toEmail = process.env.NOTIFY_EMAIL;
  const appPass = process.env.GMAIL_APP_PASSWORD;
  if (!toEmail || !appPass) return null;
  return {
    toEmail,
    transporter: nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: toEmail,
        pass: appPass,
      },
    }),
  };
}

async function sendUsageEmail(entry, stats) {
  const mailer = createMailer();
  if (!mailer) return;
  try {
    await mailer.transporter.sendMail({
      from: `"Nakshatra 2027 Tracker" <${mailer.toEmail}>`,
      to: mailer.toEmail,
      subject: `🔮 Nakshatra 2027: ${entry.name || 'Someone'} used your app (Today: ${stats.todayCount})`,
      html: `
        <div style="font-family: sans-serif; max-width: 520px; padding: 16px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="margin: 0 0 12px; color: #4c1d95;">✨ New Birth Chart Generated</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${entry.name || 'Guest'}</p>
          <p style="margin: 4px 0;"><strong>DOB:</strong> ${entry.dob || '-'}</p>
          <p style="margin: 4px 0;"><strong>Place:</strong> ${entry.place || '-'}</p>
          <p style="margin: 4px 0;"><strong>Language:</strong> ${entry.lang || 'en'}</p>
          <p style="margin: 4px 0;"><strong>Time:</strong> ${entry.created_at}</p>
          <hr style="margin: 14px 0; border: none; border-top: 1px solid #e2e8f0;" />
          <p style="margin: 4px 0; font-size: 15px;">
            📊 <strong>Today's Users:</strong> ${stats.todayCount} &nbsp;|&nbsp;
            <strong>All-Time Total:</strong> ${stats.totalCount}
          </p>
        </div>
      `,
    });
  } catch (err) {
    console.error('Email send error:', err.message);
  }
}

function recordUsage(entry) {
  const created_at = getIstTimestampString();
  const date_ist = getIstDateString();
  const cleanEntry = {
    created_at,
    date_ist,
    name: String(entry.name || 'Guest').slice(0, 80),
    dob: String(entry.dob || '').slice(0, 20),
    place: String(entry.place || '').slice(0, 80),
    lang: String(entry.lang || 'en').slice(0, 10),
    mode: String(entry.mode || 'built-in').slice(0, 30),
  };

  db.prepare(
    'INSERT INTO usage_events (created_at, date_ist, name, dob, place, lang, mode) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(
    cleanEntry.created_at,
    cleanEntry.date_ist,
    cleanEntry.name,
    cleanEntry.dob,
    cleanEntry.place,
    cleanEntry.lang,
    cleanEntry.mode
  );

  const stats = getStatsSummary();
  sendUsageEmail(cleanEntry, stats);
  return stats;
}

app.post('/api/track', (req, res) => {
  const stats = recordUsage(req.body || {});
  res.json({ ok: true, todayCount: stats.todayCount, totalCount: stats.totalCount });
});

app.get('/api/stats', (_req, res) => {
  res.json({
    ...getStatsSummary(),
    emailConfigured: Boolean(process.env.NOTIFY_EMAIL && process.env.GMAIL_APP_PASSWORD),
  });
});

app.get('/api/test-email', async (_req, res) => {
  const mailer = createMailer();
  if (!mailer) {
    return res.status(400).json({
      ok: false,
      error: 'Set NOTIFY_EMAIL and GMAIL_APP_PASSWORD in Render Environment Variables first.',
    });
  }
  try {
    const stats = getStatsSummary();
    await sendUsageEmail(
      {
        name: 'Test Notification',
        dob: '2000-01-01',
        place: 'Mumbai, India',
        lang: 'en',
        created_at: getIstTimestampString(),
      },
      stats
    );
    res.json({ ok: true, sentTo: mailer.toEmail });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Clean HTML Creator Dashboard at /admin
app.get('/admin', (_req, res) => {
  const stats = getStatsSummary();
  const emailConfigured = Boolean(process.env.NOTIFY_EMAIL && process.env.GMAIL_APP_PASSWORD);
  const dailyRows = stats.daily
    .map((d) => `<tr><td>${d.date}</td><td><strong>${d.count}</strong></td></tr>`)
    .join('');
  const recentRows = stats.recent
    .map(
      (r) =>
        `<tr><td>${r.created_at}</td><td>${r.name}</td><td>${r.dob || '-'}</td><td>${r.place || '-'}</td><td>${r.lang}</td></tr>`
    )
    .join('');

  res.send(`<!doctype html>
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Nakshatra 2027 • Usage Dashboard</title>
      <style>
        body { font-family: system-ui, sans-serif; background: #0b0d1a; color: #f8fafc; padding: 20px; max-width: 860px; margin: 0 auto; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 20px; }
        .card { background: #141830; border: 1px solid rgba(255,255,255,0.12); border-radius: 14px; padding: 16px; }
        .num { font-size: 2rem; font-weight: 800; color: #f5c451; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 0.86rem; }
        th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid rgba(255,255,255,0.08); }
        th { color: #94a3b8; }
        .btn { display: inline-block; background: #f5c451; color: #0b0d1a; font-weight: 700; padding: 8px 14px; border-radius: 8px; text-decoration: none; font-size: 0.85rem; }
      </style>
    </head>
    <body>
      <h1>🔮 Nakshatra 2027 — Creator Stats</h1>
      <div class="grid">
        <div class="card"><div>Today (${stats.todayDate})</div><div class="num">${stats.todayCount}</div></div>
        <div class="card"><div>All-Time Total</div><div class="num">${stats.totalCount}</div></div>
        <div class="card"><div>Email Alerts</div><div style="margin-top:8px;font-weight:700;color:${emailConfigured ? '#34d399' : '#fb7185'}">${emailConfigured ? 'Active (' + process.env.NOTIFY_EMAIL + ')' : 'Not Configured'}</div></div>
      </div>
      <p><a class="btn" href="/api/test-email">Send Test Email</a> &nbsp; <a class="btn" style="background:#334155;color:#fff" href="/">Back to App</a></p>
      <div class="card" style="margin-bottom:16px">
        <h3>Daily Usage (Last 14 Days)</h3>
        <table><thead><tr><th>Date (IST)</th><th>Users</th></tr></thead><tbody>${dailyRows || '<tr><td colspan="2">No data yet</td></tr>'}</tbody></table>
      </div>
      <div class="card" style="overflow-x:auto">
        <h3>Recent Visitors</h3>
        <table><thead><tr><th>Time</th><th>Name</th><th>DOB</th><th>Place</th><th>Lang</th></tr></thead><tbody>${recentRows || '<tr><td colspan="5">No visitors yet</td></tr>'}</tbody></table>
      </div>
    </body>
  </html>`);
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
    emailConfigured: Boolean(process.env.NOTIFY_EMAIL && process.env.GMAIL_APP_PASSWORD),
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
