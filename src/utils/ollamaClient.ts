import type { Language } from '../i18n/translations';
import { NAKSHATRAS, ZODIAC_SIGNS } from './astroEngine';
import type { AstroReport, BirthInput } from './astroEngine';

export interface OllamaInsight {
  theme: string;
  mantra: string;
  career: string;
  love: string;
  health: string;
  spiritual: string;
  shiftNote: string;
  quarters: [string, string, string, string];
}

export const DEFAULT_OLLAMA_MODELS = [
  'llama3.2',
  'qwen2.5:7b',
  'gemma2:2b',
  'mistral',
];

const LANG_NAME: Record<Language, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी in Devanagari script)',
  ta: 'Tamil (தமிழ் in Tamil script)',
  te: 'Telugu (తెలుగు in Telugu script)',
};

export async function checkOllamaModels(baseUrl: string): Promise<{
  connected: boolean;
  models: string[];
}> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  try {
    const res = await fetch(`${cleanBase}/api/tags`, {
      method: 'GET',
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return { connected: false, models: [] };
    const data = await res.json();
    const models: string[] = Array.isArray(data?.models)
      ? data.models.map((m: { name?: string }) => m.name).filter(Boolean)
      : [];
    return { connected: true, models };
  } catch {
    return { connected: false, models: [] };
  }
}

export async function generateOllamaPrediction(
  baseUrl: string,
  model: string,
  birth: BirthInput,
  report: AstroReport,
  lang: Language
): Promise<OllamaInsight> {
  const cleanBase = baseUrl.replace(/\/+$/, '');

  const sun = ZODIAC_SIGNS[report.sunSignIndex].western.en;
  const moon = ZODIAC_SIGNS[report.moonSignIndex].vedic.en;
  const asc = ZODIAC_SIGNS[report.ascendantIndex].vedic.en;
  const nakshatra = NAKSHATRAS[report.nakshatraIndex];
  const planetsSummary = report.planets
    .map((p) => `${p.name.en}: ${ZODIAC_SIGNS[p.signIndex].vedic.en} (House ${p.house})`)
    .join(', ');

  const systemPrompt = `You are a warm, insightful Vedic & Western astrologer and numerologist.
Respond ONLY with valid JSON matching this exact schema (no markdown fences, no extra keys):
{
  "theme": "short 4-7 word 2027 theme",
  "mantra": "short 1-sentence 2027 affirmation",
  "career": "2 concise sentences on 2027 career & finance",
  "love": "2 concise sentences on 2027 love & relationships",
  "health": "2 concise sentences on 2027 health & vitality",
  "spiritual": "2 concise sentences on 2027 mindset & growth",
  "shiftNote": "2 concise sentences comparing 2026 vs 2027 for this person",
  "quarters": ["Q1 Jan-Mar 2027 advice", "Q2 Apr-Jun 2027 advice", "Q3 Jul-Sep 2027 advice", "Q4 Oct-Dec 2027 advice"]
}
Write ALL string values naturally in ${LANG_NAME[lang]}.`;

  const userPrompt = `Generate a personalized 2027 astrology & numerology forecast for:
Name: ${birth.name}
DOB: ${birth.dob}, Time: ${birth.tobUnknown ? 'Unknown (noon)' : birth.tob}, Place: ${birth.place}
Sun Sign: ${sun}
Moon Sign (Rashi): ${moon}
Ascendant (Lagna): ${asc}
Nakshatra: ${nakshatra}
Planetary Positions: ${planetsSummary}
Numerology: Mulank=${report.lifePath}, Bhagyank=${report.destinyNumber}, 2026 Personal Year=${report.personalYear2026}, 2027 Personal Year=${report.personalYear2027}
2027 Universal Year: 11/2 (Intuition, Partnerships, Alignment) vs 2026 Universal Year: 1 (New Beginnings).`;

  const res = await fetch(`${cleanBase}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      stream: false,
      format: 'json',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Ollama returned HTTP ${res.status}`);
  }

  const data = await res.json();
  const content: string = data?.message?.content || '';
  const parsed = JSON.parse(content);

  if (
    !parsed ||
    typeof parsed.theme !== 'string' ||
    !Array.isArray(parsed.quarters) ||
    parsed.quarters.length < 4
  ) {
    throw new Error('Unexpected JSON shape from Ollama');
  }

  return {
    theme: parsed.theme,
    mantra: parsed.mantra || '',
    career: parsed.career || '',
    love: parsed.love || '',
    health: parsed.health || '',
    spiritual: parsed.spiritual || '',
    shiftNote: parsed.shiftNote || '',
    quarters: [
      String(parsed.quarters[0]),
      String(parsed.quarters[1]),
      String(parsed.quarters[2]),
      String(parsed.quarters[3]),
    ],
  };
}

export async function generateOllamaSummary(
  baseUrl: string,
  model: string,
  birth: BirthInput,
  report: AstroReport,
  lang: Language
): Promise<string> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const sun = ZODIAC_SIGNS[report.sunSignIndex].western.en;
  const moon = ZODIAC_SIGNS[report.moonSignIndex].vedic.en;
  const asc = ZODIAC_SIGNS[report.ascendantIndex].vedic.en;
  const nakshatra = NAKSHATRAS[report.nakshatraIndex];
  const planetsSummary = report.planets
    .map((p) => `${p.name.en}: ${ZODIAC_SIGNS[p.signIndex].vedic.en} (House ${p.house}, ${p.degree}°)`)
    .join('; ');

  const systemPrompt = `You are an expert Vedic & Western astrologer and numerologist.
Write a clear, engaging 2027 prediction summary between 550 and 850 words in ${LANG_NAME[lang]}.
Structure it with clear numbered headings covering:
1. Birth Chart & Graha Placements
2. 2026 vs 2027 Comparison
3. Career & Finance in 2027
4. Love & Relationships in 2027
5. Health & Mindset
6. Numerology, Lucky Colors & Q1-Q4 2027 Planning.
Use plain text paragraphs (no markdown asterisks).`;

  const userPrompt = `Person: ${birth.name}, DOB: ${birth.dob}, Time: ${birth.tobUnknown ? 'Unknown (12:00)' : birth.tob}, Place: ${birth.place}.
Sun: ${sun}, Moon (Rashi): ${moon}, Lagna: ${asc}, Nakshatra: ${nakshatra}.
Grahas: ${planetsSummary}.
Numerology: Mulank ${report.lifePath}, Bhagyank ${report.destinyNumber}, 2026 Personal Year ${report.personalYear2026} -> 2027 Personal Year ${report.personalYear2027}.
Lucky Numbers: ${report.luckyNumbers.join(', ')}, Lucky Colors: ${report.luckyColors.map((c) => c.name.en).join(' & ')}.`;

  const res = await fetch(`${cleanBase}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      stream: false,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Ollama returned HTTP ${res.status}`);
  }

  const data = await res.json();
  const text: string = (data?.message?.content || '').trim();
  if (!text) throw new Error('Empty response from Ollama');
  return text;
}
