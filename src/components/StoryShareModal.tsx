import React, { useState } from 'react';
import { Download, Copy, Check, X, Sparkles } from 'lucide-react';
import { ZODIAC_SIGNS, NAKSHATRAS } from '../utils/astroEngine';
import type { AstroReport } from '../utils/astroEngine';
import type { Language, TranslationDict } from '../i18n/translations';

interface Props {
  open: boolean;
  onClose: () => void;
  userName: string;
  report: AstroReport;
  themeText: string;
  lang: Language;
  t: TranslationDict;
}

export const StoryShareModal: React.FC<Props> = ({
  open,
  onClose,
  userName,
  report,
  themeText,
  lang,
  t,
}) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const sunSign = ZODIAC_SIGNS[report.sunSignIndex].western[lang];
  const moonSign = ZODIAC_SIGNS[report.moonSignIndex].vedic[lang];
  const color1 = report.luckyColors[0];
  const color2 = report.luckyColors[1];

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
    bg.addColorStop(0, '#090c1c');
    bg.addColorStop(0.5, '#17153b');
    bg.addColorStop(1, '#090c1c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // Subtle glow circles
    const glow1 = ctx.createRadialGradient(850, 350, 30, 850, 350, 520);
    glow1.addColorStop(0, 'rgba(139, 92, 246, 0.35)');
    glow1.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 1080, 1920);

    const glow2 = ctx.createRadialGradient(240, 1450, 30, 240, 1450, 500);
    glow2.addColorStop(0, 'rgba(245, 196, 81, 0.25)');
    glow2.addColorStop(1, 'rgba(245, 196, 81, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 1080, 1920);

    // Border card
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.55)';
    ctx.lineWidth = 4;
    ctx.roundRect(70, 120, 940, 1680, 48);
    ctx.stroke();

    ctx.textAlign = 'center';

    // Header
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText('✦ NAKSHATRA 2027 ✦', 540, 230);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(userName || 'Cosmic Explorer', 540, 340);

    ctx.fillStyle = '#a5b4cf';
    ctx.font = '34px sans-serif';
    ctx.fillText(`${sunSign}  •  ${moonSign}  •  ${NAKSHATRAS[report.nakshatraIndex]}`, 540, 410);

    // Score circle
    ctx.beginPath();
    ctx.arc(540, 620, 130, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245, 196, 81, 0.12)';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#f5c451';
    ctx.stroke();

    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 92px sans-serif';
    ctx.fillText(`${report.overall2027Score}%`, 540, 640);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '26px sans-serif';
    ctx.fillText('2027 COSMIC SCORE', 540, 690);

    // Theme
    ctx.fillStyle = '#c4b5fd';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('2027 THEME', 540, 840);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText(themeText.slice(0, 36), 540, 910);

    // 2026 -> 2027 shift
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.roundRect(140, 990, 800, 180, 28);
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '30px sans-serif';
    ctx.fillText(`2026 Personal Year: ${report.personalYear2026}   →   2027 Personal Year: ${report.personalYear2027}`, 540, 1065);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(`Lucky Numbers: ${report.luckyNumbers.join(' • ')}`, 540, 1125);

    // Lucky Color Swatches
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('2027 POWER COLORS', 540, 1270);

    ctx.fillStyle = color1.hex;
    ctx.beginPath();
    ctx.arc(380, 1370, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '30px sans-serif';
    ctx.fillText(color1.name[lang], 380, 1465);

    ctx.fillStyle = color2.hex;
    ctx.beginPath();
    ctx.arc(700, 1370, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(color2.name[lang], 700, 1465);

    // Footer
    ctx.fillStyle = '#7080a0';
    ctx.font = '28px sans-serif';
    ctx.fillText('Check your 2027 Birth Chart & Prediction', 540, 1690);
    ctx.fillStyle = '#f5c451';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(window.location.origin, 540, 1740);

    const link = document.createElement('a');
    link.download = `nakshatra-2027-${(userName || 'card').toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCopyCaption = async () => {
    const caption = `✨ My 2027 Cosmic Forecast (${userName}):\n🔮 ${sunSign} | ${moonSign}\n🌟 2027 Cosmic Score: ${report.overall2027Score}%\n🎨 Power Color: ${color1.name[lang]}\n🔢 Personal Year: ${report.personalYear2026} → ${report.personalYear2027}\n\nCheck your 2027 Birth Chart & 2026 vs 2027 prediction here: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-label={t.shareModalTitle} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <Sparkles size={18} color="#f5c451" />
            {t.shareModalTitle}
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#a5b4cf', cursor: 'pointer' }}
            aria-label={t.close}
          >
            <X size={20} />
          </button>
        </div>

        <div className="story-preview">
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: '#f5c451', fontWeight: 700, marginBottom: 6 }}>
            ✦ NAKSHATRA 2027 ✦
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 4 }}>{userName}</div>
          <div style={{ fontSize: '0.8rem', color: '#a5b4cf', marginBottom: 14 }}>
            {sunSign} • {moonSign}
          </div>

          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              border: '3px solid #f5c451',
              margin: '0 auto 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(245,196,81,0.1)',
            }}
          >
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f5c451', lineHeight: 1 }}>
              {report.overall2027Score}%
            </span>
            <span style={{ fontSize: '0.6rem', color: '#a5b4cf' }}>2027</span>
          </div>

          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#f8fafc', marginBottom: 10 }}>
            {themeText}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, alignItems: 'center', marginBottom: 8 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem' }}>
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: color1.hex, display: 'inline-block' }} />
              {color1.name[lang]}
            </span>
            <span style={{ fontSize: '0.78rem', color: '#34d399', fontWeight: 600 }}>
              PY {report.personalYear2026} → {report.personalYear2027}
            </span>
          </div>
        </div>

        <div className="form-stack">
          <button type="button" className="btn-primary" onClick={handleDownloadPng}>
            <Download size={17} />
            {t.downloadPng}
          </button>
          <button type="button" className="btn-secondary" onClick={handleCopyCaption}>
            {copied ? <Check size={17} color="#34d399" /> : <Copy size={17} />}
            {copied ? t.copiedMsg : t.copyCaption}
          </button>
        </div>
      </div>
    </div>
  );
};
