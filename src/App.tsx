import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  Share2,
  Bot,
  RefreshCw,
  Settings2,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './i18n/translations';
import type { Language } from './i18n/translations';
import type { BirthInput } from './utils/astroEngine';
import {
  NAKSHATRAS,
  POPULAR_CITIES,
  ZODIAC_SIGNS,
  generateAstroReport,
  generateDetailedSummary,
  getPersonalYearInsight,
} from './utils/astroEngine';
import {
  DEFAULT_OLLAMA_MODELS,
  checkOllamaModels,
  generateOllamaSummary,
} from './utils/ollamaClient';
import { BirthChartSvg } from './components/BirthChartSvg';
import { StoryShareModal } from './components/StoryShareModal';
import { CalendarDatePicker } from './components/CalendarDatePicker';

const STORAGE_KEY = 'nakshatra_2027_single_v1';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [generated, setGenerated] = useState<boolean>(false);
  const [shareOpen, setShareOpen] = useState<boolean>(false);

  const [birth, setBirth] = useState<BirthInput>({
    name: '',
    dob: '',
    tob: '',
    tobUnknown: false,
    place: '',
  });

  // Free Local LLM (Ollama) state
  const [ollamaUrl, setOllamaUrl] = useState('/api/ollama');
  const [ollamaModel, setOllamaModel] = useState('llama3.2');
  const [availableModels, setAvailableModels] = useState<string[]>(DEFAULT_OLLAMA_MODELS);
  const [ollamaOnline, setOllamaOnline] = useState<boolean>(false);
  const [ollamaLoading, setOllamaLoading] = useState<boolean>(false);
  const [ollamaError, setOllamaError] = useState<string>('');
  const [ollamaSettingsOpen, setOllamaSettingsOpen] = useState<boolean>(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [geminiChartOverride, setGeminiChartOverride] = useState<{
    ascendantIndex: number;
    moonSignIndex: number;
    planets: { id: string; signIndex: number; degree: number }[];
  } | null>(null);
  const [geminiApiKey, setGeminiApiKey] = useState<string>('');
  const [geminiBackendReady, setGeminiBackendReady] = useState<boolean>(false);
  const [geminiLoading, setGeminiLoading] = useState<boolean>(false);

  useEffect(() => {
    try {
      // Only restore preferred language; never persist or prefill personal birth details
      const savedLang = localStorage.getItem('nakshatra_2027_lang');
      if (savedLang && ['en', 'hi', 'ta', 'te'].includes(savedLang)) {
        setLang(savedLang as Language);
      }
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('nakshatra_2027_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const t = TRANSLATIONS[lang];
  const baseReport = useMemo(() => generateAstroReport(birth), [birth]);
  const report = useMemo(() => {
    if (!geminiChartOverride) return baseReport;
    const asc = geminiChartOverride.ascendantIndex;
    const updatedPlanets = baseReport.planets.map((p) => {
      const ov = geminiChartOverride.planets.find((gp) => gp.id === p.id);
      if (!ov) return p;
      const signIndex = ((ov.signIndex % 12) + 12) % 12;
      const house = ((signIndex - asc + 12) % 12) + 1;
      return { ...p, signIndex, house, degree: Number(ov.degree.toFixed(1)) };
    });
    return {
      ...baseReport,
      ascendantIndex: asc,
      moonSignIndex: geminiChartOverride.moonSignIndex ?? baseReport.moonSignIndex,
      planets: updatedPlanets,
    };
  }, [baseReport, geminiChartOverride]);
  const insight = useMemo(
    () => getPersonalYearInsight(report.personalYear2027, lang),
    [report.personalYear2027, lang]
  );

  const builtInSummary = useMemo(
    () => generateDetailedSummary(birth, report, lang),
    [birth, report, lang]
  );

  const activeSummary = aiSummary ?? builtInSummary;
  const wordCount = useMemo(
    () => activeSummary.trim().split(/\s+/).filter(Boolean).length,
    [activeSummary]
  );

  const checkOllama = async (url = ollamaUrl) => {
    const status = await checkOllamaModels(url);
    setOllamaOnline(status.connected);
    if (status.models.length > 0) {
      setAvailableModels(status.models);
      if (!status.models.includes(ollamaModel)) {
        setOllamaModel(status.models[0]);
      }
    }
  };

  useEffect(() => {
    if (generated) {
      checkOllama();
      fetch('/api/health')
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.geminiConfigured) setGeminiBackendReady(true);
        })
        .catch(() => {});
    }
  }, [generated]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birth.dob) {
      alert('Please select your Date of Birth from the calendar.');
      return;
    }
    if (!birth.name.trim()) {
      setBirth((prev) => ({ ...prev, name: 'Cosmic Explorer' }));
    }
    setAiSummary(null);
    setGeminiChartOverride(null);
    setGenerated(true);
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: birth.name.trim() || 'Explorer',
        dob: birth.dob,
        place: birth.place,
        lang,
        mode: 'chart-generated',
      }),
    }).catch(() => {});
  };

  const handleGenerateGemini = async () => {
    setGeminiLoading(true);
    setOllamaError('');
    try {
      const res = await fetch('/api/gemini-astro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          birth,
          report: baseReport,
          lang,
          apiKey: geminiApiKey.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
      if (typeof data.ascendantIndex === 'number' && Array.isArray(data.planets)) {
        setGeminiChartOverride({
          ascendantIndex: data.ascendantIndex,
          moonSignIndex: typeof data.moonSignIndex === 'number' ? data.moonSignIndex : baseReport.moonSignIndex,
          planets: data.planets,
        });
      }
      if (data.summary) setAiSummary(data.summary);
    } catch (err) {
      setOllamaError(
        err instanceof Error
          ? err.message
          : 'Gemini backend unreachable. Run `npm run server` and set GEMINI_API_KEY.'
      );
    } finally {
      setGeminiLoading(false);
    }
  };

  const handleGenerateAi = async () => {
    setOllamaLoading(true);
    setOllamaError('');
    try {
      const text = await generateOllamaSummary(ollamaUrl, ollamaModel, birth, report, lang);
      setAiSummary(text);
    } catch (err) {
      setOllamaError(
        err instanceof Error
          ? `${err.message}. Start Ollama locally (ollama serve) with "${ollamaModel}".`
          : 'Could not reach Ollama.'
      );
    } finally {
      setOllamaLoading(false);
    }
  };

  return (
    <div className="app-shell">
      {/* Top Bar */}
      <header className="top-nav">
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={19} />
          </div>
          <div>
            <div className="brand-title font-display">{t.appTitle}</div>
            <div className="brand-sub">{t.appTagline}</div>
          </div>
        </div>

        <div className="nav-actions">
          <select
            aria-label={t.chooseLanguage}
            className="lang-select"
            value={lang}
            onChange={(e) => {
              setLang(e.target.value as Language);
              setAiSummary(null);
            }}
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.native}
              </option>
            ))}
          </select>

          {generated && (
            <button
              type="button"
              className="icon-btn"
              style={{ borderColor: 'rgba(245,196,81,0.45)', color: '#f5c451' }}
              onClick={() => setShareOpen(true)}
            >
              <Share2 size={14} />
              IG
            </button>
          )}
        </div>
      </header>

      {/* TOP: SIMPLE BIRTH DETAILS FORM */}
      <section className="glass-card gold-accent">
        <h1 className="h1-title font-display" style={{ fontSize: '1.35rem', marginBottom: 4 }}>
          {t.detailsTitle}
        </h1>
        <p className="subtitle" style={{ marginBottom: 14 }}>{t.detailsSubtitle}</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <div>
              <label className="field-label" htmlFor="full-name">{t.nameLabel}</label>
              <input
                id="full-name"
                type="text"
                required
                className="input-box"
                placeholder={t.namePlaceholder}
                value={birth.name}
                onChange={(e) => setBirth({ ...birth, name: e.target.value })}
              />
            </div>

            <div>
              <label className="field-label" htmlFor="dob">{t.dobLabel}</label>
              <CalendarDatePicker
                id="dob"
                value={birth.dob}
                onChange={(val) => setBirth({ ...birth, dob: val })}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label className="field-label" htmlFor="tob">{t.tobLabel}</label>
              <input
                id="tob"
                type="time"
                disabled={birth.tobUnknown}
                className="input-box"
                value={birth.tob}
                onChange={(e) => setBirth({ ...birth, tob: e.target.value })}
                style={{ opacity: birth.tobUnknown ? 0.5 : 1 }}
              />
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={birth.tobUnknown}
                  onChange={(e) => setBirth({ ...birth, tobUnknown: e.target.checked })}
                />
                <span>{t.tobUnknown}</span>
              </label>
            </div>

            <div>
              <label className="field-label" htmlFor="pob">{t.placeLabel}</label>
              <input
                id="pob"
                type="text"
                required
                className="input-box"
                placeholder={t.placePlaceholder}
                value={birth.place}
                onChange={(e) => setBirth({ ...birth, place: e.target.value })}
              />
              <div className="chip-row">
                {POPULAR_CITIES.slice(0, 6).map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`city-chip ${birth.place === c.name ? 'selected' : ''}`}
                    onClick={() => setBirth({ ...birth, place: c.name })}
                  >
                    {c.name.split(',')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            <Sparkles size={17} />
            {t.generateBtn}
          </button>
        </form>
      </section>

      {/* BELOW: 2-COLUMN RESULTS (KUNDLI LEFT, 500-1000 WORD SUMMARY RIGHT) */}
      {generated && (
        <div className="results-split">
          {/* LEFT: KUNDLI + ALL 9 GRAHA PLACEMENTS */}
          <section className="glass-card">
            <h2 className="h1-title font-display" style={{ fontSize: '1.15rem', marginBottom: 4 }}>
              {t.birthChartTitle}
            </h2>
            <p className="subtitle" style={{ marginBottom: 12, fontSize: '0.82rem' }}>
              {ZODIAC_SIGNS[report.sunSignIndex].symbol} {ZODIAC_SIGNS[report.sunSignIndex].western[lang]} •{' '}
              {t.moonSign}: {ZODIAC_SIGNS[report.moonSignIndex].vedic[lang]} •{' '}
              {t.ascendant}: {ZODIAC_SIGNS[report.ascendantIndex].vedic[lang]} •{' '}
              {NAKSHATRAS[report.nakshatraIndex]}
            </p>

            <BirthChartSvg
              ascendantIndex={report.ascendantIndex}
              planets={report.planets}
              lang={lang}
              northLabel={t.northIndianChart}
              wheelLabel={t.westernWheel}
            />

            <div style={{ overflowX: 'auto' }}>
              <table className="planet-table">
                <thead>
                  <tr>
                    <th>{t.planetCol}</th>
                    <th>{t.signCol}</th>
                    <th>{t.houseCol}</th>
                    <th>{t.degreeCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {report.planets.map((p) => (
                    <tr key={p.id}>
                      <td style={{ color: '#f8fafc', fontWeight: 600 }}>
                        {p.name[lang]} ({p.short})
                      </td>
                      <td>
                        {ZODIAC_SIGNS[p.signIndex].symbol} {ZODIAC_SIGNS[p.signIndex].vedic[lang]}
                      </td>
                      <td style={{ color: '#f5c451', fontWeight: 700 }}>{p.house}</td>
                      <td>{p.degree}°</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* RIGHT: 2027 PREDICTION SUMMARY (500-1000 WORDS) */}
          <section className="glass-card gold-accent">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
              <div>
                <h2 className="h1-title font-display" style={{ fontSize: '1.18rem', marginBottom: 2 }}>
                  2027 Prediction Summary
                </h2>
                <div style={{ fontSize: '0.76rem', color: '#a5b4cf' }}>
                  {wordCount} words • {t.overall2027}: <strong style={{ color: '#f5c451' }}>{report.overall2027Score}%</strong> • PY {report.personalYear2026} → {report.personalYear2027}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setOllamaSettingsOpen((v) => !v)}
                  title="AI Settings (Gemini & Ollama)"
                >
                  <Settings2 size={14} />
                </button>
                {(aiSummary || geminiChartOverride) && (
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => {
                      setAiSummary(null);
                      setGeminiChartOverride(null);
                    }}
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  className="icon-btn"
                  disabled={geminiLoading}
                  style={{
                    background: 'rgba(245, 196, 81, 0.16)',
                    borderColor: 'rgba(245, 196, 81, 0.45)',
                    color: '#f5c451',
                  }}
                  onClick={handleGenerateGemini}
                >
                  <Sparkles size={13} />
                  {geminiLoading ? 'Gemini...' : 'Gemini AI'}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  disabled={ollamaLoading}
                  style={{
                    background: 'rgba(139, 92, 246, 0.22)',
                    borderColor: 'rgba(139, 92, 246, 0.5)',
                    color: '#e9d5ff',
                  }}
                  onClick={handleGenerateAi}
                >
                  <Bot size={14} color={ollamaOnline ? '#34d399' : '#e9d5ff'} />
                  <RefreshCw size={12} />
                  {ollamaLoading ? 'Thinking...' : 'Ollama AI'}
                </button>
              </div>
            </div>

            {ollamaError && (
              <div style={{ fontSize: '0.76rem', color: '#fb7185', marginBottom: 10 }}>
                {ollamaError}
              </div>
            )}

            {ollamaSettingsOpen && (
              <div style={{ marginBottom: 14, padding: 12, borderRadius: 12, background: 'rgba(8,10,22,0.65)', border: '1px solid rgba(255,255,255,0.1)', display: 'grid', gap: 10 }}>
                <div>
                  <label className="field-label" htmlFor="gemini-key">
                    Free Gemini API Key (optional if set in .env) — {geminiBackendReady ? 'Backend Ready' : 'Paste Google AI Studio Key'}
                  </label>
                  <input
                    id="gemini-key"
                    type="password"
                    className="input-box"
                    style={{ padding: '7px 10px', fontSize: '0.8rem' }}
                    placeholder="AIza... (from aistudio.google.com/apikey)"
                    value={geminiApiKey}
                    onChange={(e) => setGeminiApiKey(e.target.value)}
                  />
                </div>
                <div className="form-grid-2">
                  <div>
                    <label className="field-label" htmlFor="ollama-url">Ollama Endpoint</label>
                    <input
                      id="ollama-url"
                      type="text"
                      className="input-box"
                      style={{ padding: '7px 10px', fontSize: '0.8rem' }}
                      value={ollamaUrl}
                      onChange={(e) => setOllamaUrl(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="ollama-model">Model</label>
                    <select
                      id="ollama-model"
                      className="input-box"
                      style={{ padding: '7px 10px', fontSize: '0.8rem' }}
                      value={ollamaModel}
                      onChange={(e) => setOllamaModel(e.target.value)}
                    >
                      {availableModels.map((m) => (
                        <option key={m} value={m} style={{ background: '#141830' }}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', color: '#94a3b8' }}>
                  <span>{ollamaOnline ? `Connected (${ollamaModel})` : 'Run: ollama pull llama3.2 && ollama serve'}</span>
                  <button type="button" className="icon-btn" onClick={() => checkOllama(ollamaUrl)}>
                    Test
                  </button>
                </div>
              </div>
            )}

            {/* Color swatches quick bar */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              {report.luckyColors.map((col) => (
                <div
                  key={col.hex}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 10px',
                    borderRadius: 999,
                    background: 'rgba(8,10,22,0.65)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '0.78rem',
                  }}
                >
                  <span style={{ width: 14, height: 14, borderRadius: '50%', background: col.hex, display: 'inline-block' }} />
                  <span>{col.name[lang]}</span>
                </div>
              ))}
            </div>

            {/* 500-1000 Word Summary */}
            <div className="summary-prose">{activeSummary}</div>

            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: 18 }}
              onClick={() => setShareOpen(true)}
            >
              <Share2 size={17} />
              {t.shareInstaBtn}
            </button>
          </section>
        </div>
      )}

      <StoryShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        userName={birth.name}
        report={report}
        themeText={insight.theme}
        lang={lang}
        t={t}
      />
    </div>
  );
}

export default App;
