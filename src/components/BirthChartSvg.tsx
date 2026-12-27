import React, { useState } from 'react';
import { ZODIAC_SIGNS } from '../utils/astroEngine';
import type { PlanetPosition } from '../utils/astroEngine';
import type { Language } from '../i18n/translations';

interface Props {
  ascendantIndex: number;
  planets: PlanetPosition[];
  lang: Language;
  northLabel: string;
  wheelLabel: string;
}

const SOUTH_LABEL: Record<Language, string> = {
  en: 'South Indian',
  hi: 'दक्षिण भारतीय',
  ta: 'தென்னிந்திய கட்டம்',
  te: 'దక్షిణ భారత కుండలి',
};

const INSPECTOR_HINT: Record<Language, string> = {
  en: 'Tap any house/box in the Kundli to inspect placed Grahas & degrees',
  hi: 'ग्रह और अंश देखने के लिए कुंडली के किसी भी भाव पर क्लिक करें',
  ta: 'கிரக நிலைகளைப் பார்க்க கட்டத்தில் உள்ள வீட்டைத் தட்டவும்',
  te: 'గ్రహ స్థితులను చూడటానికి కుండలిలోని ఏదైనా భావంపై నొక్కండి',
};

const HOUSE_WORD: Record<Language, string> = {
  en: 'House',
  hi: 'भाव',
  ta: 'வீடு',
  te: 'భావం',
};

const EMPTY_HOUSE: Record<Language, string> = {
  en: 'No Graha placed in this house',
  hi: 'इस भाव में कोई ग्रह नहीं है',
  ta: 'இந்த வீட்டில் கிரகம் இல்லை',
  te: 'ఈ భావంలో గ్రహం లేదు',
};

// Center coordinates for each of the 12 houses in a 340x340 North Indian Diamond Kundli
const HOUSE_CENTERS: Record<number, { x: number; y: number; signX: number; signY: number }> = {
  1: { x: 170, y: 88, signX: 170, signY: 50 },
  2: { x: 90, y: 42, signX: 90, signY: 22 },
  3: { x: 40, y: 90, signX: 20, signY: 90 },
  4: { x: 88, y: 170, signX: 50, signY: 170 },
  5: { x: 40, y: 250, signX: 20, signY: 250 },
  6: { x: 90, y: 298, signX: 90, signY: 320 },
  7: { x: 170, y: 252, signX: 170, signY: 292 },
  8: { x: 250, y: 298, signX: 250, signY: 320 },
  9: { x: 300, y: 250, signX: 320, signY: 250 },
  10: { x: 252, y: 170, signX: 292, signY: 170 },
  11: { x: 300, y: 90, signX: 320, signY: 90 },
  12: { x: 250, y: 42, signX: 250, signY: 22 },
};

// South Indian 4x4 grid mapping: signIndex (0=Aries..11=Pisces) -> [row, col]
const SOUTH_GRID_POS: Record<number, [number, number]> = {
  11: [0, 0], // Pisces
  0: [0, 1],  // Aries
  1: [0, 2],  // Taurus
  2: [0, 3],  // Gemini
  10: [1, 0], // Aquarius
  3: [1, 3],  // Cancer
  9: [2, 0],  // Capricorn
  4: [2, 3],  // Leo
  8: [3, 0],  // Sagittarius
  7: [3, 1],  // Scorpio
  6: [3, 2],  // Libra
  5: [3, 3],  // Virgo
};

export const BirthChartSvg: React.FC<Props> = ({
  ascendantIndex,
  planets,
  lang,
  northLabel,
  wheelLabel,
}) => {
  const [mode, setMode] = useState<'north' | 'south' | 'wheel'>('north');
  const [selectedHouse, setSelectedHouse] = useState<number>(1);

  const planetsByHouse = (house: number) =>
    planets.filter((p) => p.house === house);

  const planetsBySign = (signIdx: number) =>
    planets.filter((p) => p.signIndex === signIdx);

  const selectedSignIdx = (ascendantIndex + selectedHouse - 1) % 12;
  const selectedPlanets = planetsByHouse(selectedHouse);

  const renderPlanetLines = (list: PlanetPosition[]) => {
    if (list.length === 0) return ['—'];
    // Wrap into rows of 2-3 codes so boxes never overflow
    const rows: string[] = [];
    for (let i = 0; i < list.length; i += 2) {
      rows.push(
        list
          .slice(i, i + 2)
          .map((p) => p.short)
          .join(' ')
      );
    }
    return rows;
  };

  return (
    <div>
      {/* Chart Style Switcher */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`lang-pill-btn ${mode === 'north' ? 'active' : ''}`}
          style={{ flex: 1, minWidth: 105 }}
          onClick={() => setMode('north')}
        >
          {northLabel}
        </button>
        <button
          type="button"
          className={`lang-pill-btn ${mode === 'south' ? 'active' : ''}`}
          style={{ flex: 1, minWidth: 105 }}
          onClick={() => setMode('south')}
        >
          {SOUTH_LABEL[lang]}
        </button>
        <button
          type="button"
          className={`lang-pill-btn ${mode === 'wheel' ? 'active' : ''}`}
          style={{ flex: 1, minWidth: 105 }}
          onClick={() => setMode('wheel')}
        >
          {wheelLabel}
        </button>
      </div>

      {/* NORTH INDIAN DIAMOND KUNDLI */}
      {mode === 'north' && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 340 340"
            width="100%"
            style={{
              maxWidth: 360,
              background: 'rgba(8, 10, 22, 0.8)',
              borderRadius: 16,
              border: '1px solid rgba(245, 196, 81, 0.4)',
            }}
          >
            {/* Outer Box */}
            <rect x="10" y="10" width="320" height="320" fill="none" stroke="#f5c451" strokeWidth="1.5" strokeOpacity="0.7" />
            {/* Diagonals */}
            <line x1="10" y1="10" x2="330" y2="330" stroke="#f5c451" strokeWidth="1.2" strokeOpacity="0.45" />
            <line x1="330" y1="10" x2="10" y2="330" stroke="#f5c451" strokeWidth="1.2" strokeOpacity="0.45" />
            {/* Inner Diamond */}
            <polygon
              points="170,10 330,170 170,330 10,170"
              fill="rgba(139, 92, 246, 0.06)"
              stroke="#f5c451"
              strokeWidth="1.4"
              strokeOpacity="0.75"
            />

            {/* 12 Houses */}
            {Array.from({ length: 12 }, (_, idx) => {
              const house = idx + 1;
              const rashiNum = ((ascendantIndex + idx) % 12) + 1;
              const pos = HOUSE_CENTERS[house];
              const housePlanets = planetsByHouse(house);
              const lines = renderPlanetLines(housePlanets);
              const isSelected = selectedHouse === house;

              return (
                <g
                  key={house}
                  onClick={() => setSelectedHouse(house)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Click target circle */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="26"
                    fill={isSelected ? 'rgba(245, 196, 81, 0.16)' : 'transparent'}
                    stroke={isSelected ? 'rgba(245, 196, 81, 0.55)' : 'none'}
                    strokeWidth="1"
                  />
                  {/* Rashi Number */}
                  <text
                    x={pos.signX}
                    y={pos.signY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#94a3b8"
                    fontSize="10"
                    fontWeight="700"
                  >
                    R{rashiNum}
                  </text>
                  {house === 1 && (
                    <text
                      x={pos.x}
                      y={pos.y - 19}
                      textAnchor="middle"
                      fill="#2dd4bf"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      LAGNA
                    </text>
                  )}
                  {lines.map((line, lineIdx) => (
                    <text
                      key={lineIdx}
                      x={pos.x}
                      y={pos.y + (house === 1 ? 2 : -4) + lineIdx * 13}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={housePlanets.length ? '#f5c451' : '#475569'}
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* SOUTH INDIAN 4x4 KUNDLI */}
      {mode === 'south' && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 340 340"
            width="100%"
            style={{
              maxWidth: 360,
              background: 'rgba(8, 10, 22, 0.8)',
              borderRadius: 16,
              border: '1px solid rgba(245, 196, 81, 0.4)',
            }}
          >
            {/* Center info box */}
            <rect
              x="90"
              y="90"
              width="160"
              height="160"
              fill="rgba(139, 92, 246, 0.08)"
              stroke="#f5c451"
              strokeWidth="1.2"
              strokeOpacity="0.5"
            />
            <text x="170" y="158" textAnchor="middle" fill="#f5c451" fontSize="13" fontWeight="700">
              {ZODIAC_SIGNS[ascendantIndex].symbol} {ZODIAC_SIGNS[ascendantIndex].vedic[lang]}
            </text>
            <text x="170" y="178" textAnchor="middle" fill="#2dd4bf" fontSize="10" fontWeight="700">
              LAGNA / ASC
            </text>

            {/* 12 Rashi Boxes */}
            {Object.entries(SOUTH_GRID_POS).map(([signStr, [row, col]]) => {
              const signIdx = Number(signStr);
              const house = ((signIdx - ascendantIndex + 12) % 12) + 1;
              const x = 10 + col * 80;
              const y = 10 + row * 80;
              const boxPlanets = planetsBySign(signIdx);
              const lines = renderPlanetLines(boxPlanets);
              const isAsc = signIdx === ascendantIndex;
              const isSelected = selectedHouse === house;

              return (
                <g
                  key={signIdx}
                  onClick={() => setSelectedHouse(house)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={x}
                    y={y}
                    width="80"
                    height="80"
                    fill={isSelected ? 'rgba(245, 196, 81, 0.14)' : 'rgba(255,255,255,0.01)'}
                    stroke={isSelected ? '#f5c451' : 'rgba(245, 196, 81, 0.55)'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                  />
                  {isAsc && (
                    <line
                      x1={x}
                      y1={y + 18}
                      x2={x + 18}
                      y2={y}
                      stroke="#2dd4bf"
                      strokeWidth="1.8"
                    />
                  )}
                  <text x={x + 6} y={y + 14} fill="#94a3b8" fontSize="9" fontWeight="700">
                    {ZODIAC_SIGNS[signIdx].symbol} H{house}
                  </text>
                  {isAsc && (
                    <text x={x + 74} y={y + 14} textAnchor="end" fill="#2dd4bf" fontSize="8" fontWeight="700">
                      ASC
                    </text>
                  )}
                  {lines.map((line, lineIdx) => (
                    <text
                      key={lineIdx}
                      x={x + 40}
                      y={y + 38 + lineIdx * 13}
                      textAnchor="middle"
                      fill={boxPlanets.length ? '#f5c451' : '#475569'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* WESTERN ZODIAC WHEEL */}
      {mode === 'wheel' && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 340 340"
            width="100%"
            style={{
              maxWidth: 360,
              background: 'rgba(8, 10, 22, 0.8)',
              borderRadius: 16,
              border: '1px solid rgba(139, 92, 246, 0.45)',
            }}
          >
            <circle cx="170" cy="170" r="150" fill="none" stroke="#f5c451" strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx="170" cy="170" r="110" fill="rgba(139, 92, 246, 0.08)" stroke="#8b5cf6" strokeWidth="1.2" strokeOpacity="0.55" />
            <circle cx="170" cy="170" r="46" fill="rgba(8, 10, 22, 0.92)" stroke="#f5c451" strokeWidth="1" strokeOpacity="0.45" />
            <text x="170" y="166" textAnchor="middle" fill="#f5c451" fontSize="13" fontWeight="700">
              {ZODIAC_SIGNS[ascendantIndex].symbol}
            </text>
            <text x="170" y="182" textAnchor="middle" fill="#a5b4cf" fontSize="9" fontWeight="600">
              {ZODIAC_SIGNS[ascendantIndex].vedic[lang]}
            </text>

            {Array.from({ length: 12 }, (_, idx) => {
              const house = idx + 1;
              const angle = (idx * 30 - 90) * (Math.PI / 180);
              const midAngle = (idx * 30 + 15 - 90) * (Math.PI / 180);
              const x1 = 170 + 46 * Math.cos(angle);
              const y1 = 170 + 46 * Math.sin(angle);
              const x2 = 170 + 150 * Math.cos(angle);
              const y2 = 170 + 150 * Math.sin(angle);

              const signIdx = (ascendantIndex + idx) % 12;
              const sx = 170 + 130 * Math.cos(midAngle);
              const sy = 170 + 130 * Math.sin(midAngle);

              const housePlanets = planetsByHouse(house);
              const px = 170 + 80 * Math.cos(midAngle);
              const py = 170 + 80 * Math.sin(midAngle);

              return (
                <g key={idx} onClick={() => setSelectedHouse(house)} style={{ cursor: 'pointer' }}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                  <text x={sx} y={sy} textAnchor="middle" dominantBaseline="middle" fill="#c4b5fd" fontSize="13">
                    {ZODIAC_SIGNS[signIdx].symbol}
                  </text>
                  <text x={px} y={py} textAnchor="middle" dominantBaseline="middle" fill="#f5c451" fontSize="9.5" fontWeight="700">
                    {housePlanets.map((p) => p.short).join(' ')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Interactive House Inspector for Verification */}
      <div
        style={{
          marginTop: 14,
          padding: '12px 14px',
          borderRadius: 12,
          background: 'rgba(245, 196, 81, 0.08)',
          border: '1px solid rgba(245, 196, 81, 0.3)',
        }}
      >
        <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginBottom: 6 }}>
          {INSPECTOR_HINT[lang]}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <span style={{ fontWeight: 700, color: '#f5c451', fontSize: '0.92rem' }}>
            {HOUSE_WORD[lang]} {selectedHouse} • {ZODIAC_SIGNS[selectedSignIdx].symbol}{' '}
            {ZODIAC_SIGNS[selectedSignIdx].vedic[lang]} (R{selectedSignIdx + 1})
          </span>
          {selectedHouse === 1 && (
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#2dd4bf' }}>
              LAGNA / ASC
            </span>
          )}
        </div>
        {selectedPlanets.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selectedPlanets.map((p) => (
              <span
                key={p.id}
                style={{
                  fontSize: '0.8rem',
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'rgba(8, 10, 22, 0.75)',
                  border: '1px solid rgba(245, 196, 81, 0.35)',
                  color: '#f8fafc',
                  fontWeight: 600,
                }}
              >
                {p.name[lang]} ({p.short}) • {p.degree}°
              </span>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{EMPTY_HOUSE[lang]}</div>
        )}
      </div>
    </div>
  );
};
