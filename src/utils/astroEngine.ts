import type { Language } from '../i18n/translations';

export interface BirthInput {
  name: string;
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM
  tobUnknown: boolean;
  place: string;
}

export interface CityPreset {
  name: string;
  lat: number;
  lon: number;
  tz: number; // UTC offset in hours
}

export const POPULAR_CITIES: CityPreset[] = [
  { name: 'Mumbai, India', lat: 19.076, lon: 72.8777, tz: 5.5 },
  { name: 'Delhi, India', lat: 28.6139, lon: 77.209, tz: 5.5 },
  { name: 'Bengaluru, India', lat: 12.9716, lon: 77.5946, tz: 5.5 },
  { name: 'Chennai, India', lat: 13.0827, lon: 80.2707, tz: 5.5 },
  { name: 'Hyderabad, India', lat: 17.385, lon: 78.4867, tz: 5.5 },
  { name: 'Kolkata, India', lat: 22.5726, lon: 88.3639, tz: 5.5 },
  { name: 'Pune, India', lat: 18.5204, lon: 73.8567, tz: 5.5 },
  { name: 'Jaipur, India', lat: 26.9124, lon: 75.7873, tz: 5.5 },
  { name: 'Dubai, UAE', lat: 25.2048, lon: 55.2708, tz: 4 },
  { name: 'London, UK', lat: 51.5072, lon: -0.1276, tz: 0 },
  { name: 'New York, USA', lat: 40.7128, lon: -74.006, tz: -5 },
];

export interface PlanetPosition {
  id: string;
  short: string;
  name: Record<Language, string>;
  signIndex: number; // 0..11
  house: number; // 1..12
  degree: number; // 0..29.99
}

export interface LuckyColor {
  name: Record<Language, string>;
  hex: string;
  meaning: Record<Language, string>;
}

export interface ComparisonMetric {
  key: 'career' | 'wealth' | 'love' | 'health' | 'peace';
  score2026: number;
  score2027: number;
}

export interface AstroReport {
  sunSignIndex: number;
  moonSignIndex: number;
  ascendantIndex: number;
  nakshatraIndex: number;
  planets: PlanetPosition[];
  lifePath: number;
  destinyNumber: number;
  nameNumber: number;
  personalYear2026: number;
  personalYear2027: number;
  overall2027Score: number;
  domainScores: {
    career: number;
    love: number;
    health: number;
    spiritual: number;
  };
  comparison: ComparisonMetric[];
  luckyColors: LuckyColor[];
  luckyNumbers: number[];
  luckyDayIndex: number; // 0..6
  bestMonths: number[]; // 1..12
  cautionMonths: number[]; // 1..12
}

export const ZODIAC_SIGNS: {
  western: Record<Language, string>;
  vedic: Record<Language, string>;
  symbol: string;
}[] = [
  {
    symbol: '♈',
    western: { en: 'Aries', hi: 'मेष (Aries)', ta: 'மேஷம் (Aries)', te: 'మేషం (Aries)' },
    vedic: { en: 'Mesha', hi: 'मेष', ta: 'மேஷம்', te: 'మేషం' },
  },
  {
    symbol: '♉',
    western: { en: 'Taurus', hi: 'वृषभ (Taurus)', ta: 'ரிஷபம் (Taurus)', te: 'వృషభం (Taurus)' },
    vedic: { en: 'Vrishabha', hi: 'वृषभ', ta: 'ரிஷபம்', te: 'వృషభం' },
  },
  {
    symbol: '♊',
    western: { en: 'Gemini', hi: 'मिथुन (Gemini)', ta: 'மிதுனம் (Gemini)', te: 'మిథునం (Gemini)' },
    vedic: { en: 'Mithuna', hi: 'मिथुन', ta: 'மிதுனம்', te: 'మిథునం' },
  },
  {
    symbol: '♋',
    western: { en: 'Cancer', hi: 'कर्क (Cancer)', ta: 'கடகம் (Cancer)', te: 'కర్కాటకం (Cancer)' },
    vedic: { en: 'Karka', hi: 'कर्क', ta: 'கடகம்', te: 'కర్కాటకం' },
  },
  {
    symbol: '♌',
    western: { en: 'Leo', hi: 'सिंह (Leo)', ta: 'சிம்மம் (Leo)', te: 'సింహం (Leo)' },
    vedic: { en: 'Simha', hi: 'सिंह', ta: 'சிம்மம்', te: 'సింహం' },
  },
  {
    symbol: '♍',
    western: { en: 'Virgo', hi: 'कन्या (Virgo)', ta: 'கன்னி (Virgo)', te: 'కన్య (Virgo)' },
    vedic: { en: 'Kanya', hi: 'कन्या', ta: 'கன்னி', te: 'కన్య' },
  },
  {
    symbol: '♎',
    western: { en: 'Libra', hi: 'तुला (Libra)', ta: 'துலாம் (Libra)', te: 'తుల (Libra)' },
    vedic: { en: 'Tula', hi: 'तुला', ta: 'துலாம்', te: 'తుల' },
  },
  {
    symbol: '♏',
    western: { en: 'Scorpio', hi: 'वृश्चिक (Scorpio)', ta: 'விருச்சிகம் (Scorpio)', te: 'వృశ్చికం (Scorpio)' },
    vedic: { en: 'Vrishchika', hi: 'वृश्चिक', ta: 'விருச்சிகம்', te: 'వృశ్చికం' },
  },
  {
    symbol: '♐',
    western: { en: 'Sagittarius', hi: 'धनु (Sagittarius)', ta: 'தனுசு (Sagittarius)', te: 'ధనుస్సు (Sagittarius)' },
    vedic: { en: 'Dhanu', hi: 'धनु', ta: 'தனுசு', te: 'ధనుస్సు' },
  },
  {
    symbol: '♑',
    western: { en: 'Capricorn', hi: 'मकर (Capricorn)', ta: 'మకరం (Capricorn)', te: 'మకరం (Capricorn)' },
    vedic: { en: 'Makara', hi: 'मकर', ta: 'மகரம்', te: 'మకరం' },
  },
  {
    symbol: '♒',
    western: { en: 'Aquarius', hi: 'कुंभ (Aquarius)', ta: 'கும்பம் (Aquarius)', te: 'కుంభం (Aquarius)' },
    vedic: { en: 'Kumbha', hi: 'कुंभ', ta: 'கும்பம்', te: 'కుంభం' },
  },
  {
    symbol: '♓',
    western: { en: 'Pisces', hi: 'मीन (Pisces)', ta: 'மீனம் (Pisces)', te: 'మీనం (Pisces)' },
    vedic: { en: 'Meena', hi: 'मीन', ta: 'மீனம்', te: 'మీనం' },
  },
];

// Fix Tamil Capricorn typo cleanly
ZODIAC_SIGNS[9].western.ta = 'மகரம் (Capricorn)';
ZODIAC_SIGNS[9].vedic.ta = 'மகரம்';

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

const MONTHS_LOCALIZED: Record<Language, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  hi: ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  ta: ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'],
  te: ['జన', 'ఫిబ్ర', 'మార్చి', 'ఏప్రి', 'మే', 'జూన్', 'జులై', 'ఆగ', 'సెప్టె', 'అక్టో', 'నవం', 'డిసెం'],
};

const DAYS_LOCALIZED: Record<Language, string[]> = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  hi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
  ta: ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'],
  te: ['ఆదివారం', 'సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం'],
};

export function formatMonths(indices: number[], lang: Language): string {
  return indices.map((m) => MONTHS_LOCALIZED[lang][(m - 1) % 12]).join(', ');
}

export function formatDay(idx: number, lang: Language): string {
  return DAYS_LOCALIZED[lang][idx % 7];
}

function reduceToSingleDigit(n: number): number {
  let val = Math.abs(Math.floor(n));
  while (val > 9) {
    val = String(val)
      .split('')
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return val === 0 ? 1 : val;
}

function getSunSignIndex(month: number, day: number): number {
  // Tropical Sun sign boundaries
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 0; // Aries
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 1; // Taurus
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 2; // Gemini
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 3; // Cancer
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 4; // Leo
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 5; // Virgo
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 6; // Libra
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 7; // Scorpio
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 8; // Sagittarius
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 9; // Capricorn
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 10; // Aquarius
  return 11; // Pisces
}

function getCityCoords(place: string): { lat: number; lon: number; tz: number } {
  const lower = place.toLowerCase();
  const match = POPULAR_CITIES.find((c) => lower.includes(c.name.split(',')[0].toLowerCase()));
  if (match) return { lat: match.lat, lon: match.lon, tz: match.tz };
  // Default to India Standard Time (5.5) if Indian city or fallback
  let hash = 0;
  for (let i = 0; i < place.length; i++) {
    hash = (hash * 31 + place.charCodeAt(i)) % 3600;
  }
  return { lat: 20 + (hash % 12), lon: 73 + ((hash >> 2) % 14), tz: 5.5 };
}

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function helioToGeoLon(
  a: number,
  e: number,
  iDeg: number,
  nodeDeg: number,
  periDeg: number,
  L0: number,
  nDegPerDay: number,
  d: number,
  earthX: number,
  earthY: number
): number {
  const M = normalizeDeg(L0 + nDegPerDay * d - periDeg) * DEG2RAD;
  const E = M + e * Math.sin(M) * (1 + e * Math.cos(M));
  const xv = a * (Math.cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const v = Math.atan2(yv, xv);
  const r = Math.sqrt(xv * xv + yv * yv);

  const N = nodeDeg * DEG2RAD;
  const w = (periDeg - nodeDeg) * DEG2RAD;
  const inc = iDeg * DEG2RAD;

  const xh = r * (Math.cos(N) * Math.cos(v + w) - Math.sin(N) * Math.sin(v + w) * Math.cos(inc));
  const yh = r * (Math.sin(N) * Math.cos(v + w) + Math.cos(N) * Math.sin(v + w) * Math.cos(inc));

  return normalizeDeg(Math.atan2(yh - earthY, xh - earthX) * RAD2DEG);
}

export function generateAstroReport(input: BirthInput): AstroReport {
  const [yStr, mStr, dStr] = (input.dob || '1998-05-15').split('-');
  const year = Number(yStr) || 1998;
  const month = Number(mStr) || 5;
  const day = Number(dStr) || 15;

  const [hhStr, mmStr] = (input.tobUnknown ? '12:00' : input.tob || '12:00').split(':');
  const hour = Number(hhStr) || 12;
  const minute = Number(mmStr) || 0;

  const coords = getCityCoords(input.place || 'Mumbai');

  // Days since J2000.0 (2000 Jan 1 12:00 UT)
  const dateUtc = Date.UTC(year, month - 1, day, hour, minute) - coords.tz * 3600 * 1000;
  const d = (dateUtc - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;

  // Lahiri Ayanamsa
  const ayanamsa = 23.857 + 0.013968 * (d / 365.25);

  // Sun (and Earth heliocentric position)
  const mSun = normalizeDeg(357.5291 + 0.98560028 * d);
  const sunTrop = normalizeDeg(
    280.4665 +
      0.98564736 * d +
      1.9148 * Math.sin(mSun * DEG2RAD) +
      0.02 * Math.sin(2 * mSun * DEG2RAD)
  );
  const sunSid = normalizeDeg(sunTrop - ayanamsa);
  const rEarth = 1.00014 - 0.01671 * Math.cos(mSun * DEG2RAD) - 0.00014 * Math.cos(2 * mSun * DEG2RAD);
  const lEarth = normalizeDeg(sunTrop + 180) * DEG2RAD;
  const earthX = rEarth * Math.cos(lEarth);
  const earthY = rEarth * Math.sin(lEarth);

  // Moon (with major perturbations)
  const l0Moon = 218.3165 + 13.17639648 * d;
  const mMoon = normalizeDeg(134.9634 + 13.06499295 * d) * DEG2RAD;
  const dMoon = normalizeDeg(297.8502 + 12.19074912 * d) * DEG2RAD;
  const moonTrop = normalizeDeg(
    l0Moon +
      6.2888 * Math.sin(mMoon) +
      1.274 * Math.sin(2 * dMoon - mMoon) +
      0.6583 * Math.sin(2 * dMoon) +
      0.2136 * Math.sin(2 * mMoon) -
      0.1851 * Math.sin(mSun * DEG2RAD)
  );
  const moonSid = normalizeDeg(moonTrop - ayanamsa);

  // Geocentric planetary longitudes (J2000 orbital elements)
  const mercTrop = helioToGeoLon(0.387098, 0.205635, 7.0047, 48.3313, 77.4564, 252.2509, 4.09233445, d, earthX, earthY);
  const venusTrop = helioToGeoLon(0.72333, 0.006773, 3.3946, 76.6799, 131.5329, 181.9798, 1.60213034, d, earthX, earthY);
  const marsTrop = helioToGeoLon(1.523688, 0.093405, 1.8497, 49.5574, 336.0408, 355.433, 0.52402068, d, earthX, earthY);
  const jupTrop = helioToGeoLon(5.20256, 0.048498, 1.303, 100.4542, 14.7538, 34.3515, 0.08309121, d, earthX, earthY);
  const satTrop = helioToGeoLon(9.55475, 0.055546, 2.4886, 113.6634, 92.4319, 50.0774, 0.03345965, d, earthX, earthY);

  const mercSid = normalizeDeg(mercTrop - ayanamsa);
  const venusSid = normalizeDeg(venusTrop - ayanamsa);
  const marsSid = normalizeDeg(marsTrop - ayanamsa);
  const jupSid = normalizeDeg(jupTrop - ayanamsa);
  const satSid = normalizeDeg(satTrop - ayanamsa);
  const rahuSid = normalizeDeg(125.0445 - 0.05295377 * d - ayanamsa);
  const ketuSid = normalizeDeg(rahuSid + 180);

  // True Ascendant (Lagna) via RAMC, Obliquity, and Geographic Latitude
  const ramc = normalizeDeg(280.46061837 + 360.98564736629 * d + coords.lon) * DEG2RAD;
  const eps = 23.439291 * DEG2RAD;
  const latRad = coords.lat * DEG2RAD;
  const ascTrop = normalizeDeg(
    Math.atan2(
      Math.cos(ramc),
      -(Math.sin(ramc) * Math.cos(eps) + Math.tan(latRad) * Math.sin(eps))
    ) * RAD2DEG
  );
  const lagnaSid = normalizeDeg(ascTrop - ayanamsa);

  const sunSignIndex = getSunSignIndex(month, day);
  const moonSignIndex = Math.floor(moonSid / 30) % 12;
  const ascendantIndex = Math.floor(lagnaSid / 30) % 12;
  const nakshatraIndex = Math.floor(moonSid / (360 / 27)) % 27;

  const makePlanet = (
    id: string,
    short: string,
    name: Record<Language, string>,
    lon: number
  ): PlanetPosition => {
    const signIndex = Math.floor(lon / 30) % 12;
    const house = ((signIndex - ascendantIndex + 12) % 12) + 1;
    const degree = Number((lon % 30).toFixed(1));
    return { id, short, name, signIndex, house, degree };
  };

  const planets: PlanetPosition[] = [
    makePlanet('sun', 'Su', { en: 'Sun', hi: 'सूर्य', ta: 'சூரியன்', te: 'సూర్యుడు' }, sunSid),
    makePlanet('moon', 'Mo', { en: 'Moon', hi: 'चंद्र', ta: 'சந்திரன்', te: 'చంద్రుడు' }, moonSid),
    makePlanet('mars', 'Ma', { en: 'Mars', hi: 'मंगल', ta: 'செவ்வாய்', te: 'కుజుడు' }, marsSid),
    makePlanet('mercury', 'Me', { en: 'Mercury', hi: 'बुध', ta: 'புதன்', te: 'బుధుడు' }, mercSid),
    makePlanet('jupiter', 'Ju', { en: 'Jupiter', hi: 'गुरु', ta: 'வியாழன்', te: 'గురుడు' }, jupSid),
    makePlanet('venus', 'Ve', { en: 'Venus', hi: 'शुक्र', ta: 'வெள்ளி', te: 'శుక్రుడు' }, venusSid),
    makePlanet('saturn', 'Sa', { en: 'Saturn', hi: 'शनि', ta: 'சனி', te: 'శని' }, satSid),
    makePlanet('rahu', 'Ra', { en: 'Rahu', hi: 'राहु', ta: 'ராகு', te: 'రాహువు' }, rahuSid),
    makePlanet('ketu', 'Ke', { en: 'Ketu', hi: 'केतु', ta: 'கேது', te: 'కేతువు' }, ketuSid),
  ];

  // Numerology
  const lifePath = reduceToSingleDigit(day);
  const destinyNumber = reduceToSingleDigit(
    `${year}${month}${day}`.split('').reduce((s, c) => s + Number(c), 0)
  );
  const cleanName = (input.name || 'Star').toUpperCase().replace(/[^A-Z]/g, '');
  const nameSum = cleanName.split('').reduce((acc, ch) => acc + ((ch.charCodeAt(0) - 64 - 1) % 9) + 1, 0);
  const nameNumber = reduceToSingleDigit(nameSum || 7);

  const personalYear2026 = reduceToSingleDigit(month + day + 2 + 0 + 2 + 6);
  const personalYear2027 = reduceToSingleDigit(month + day + 2 + 0 + 2 + 7);

  // Deterministic 2027 & 2026 scores
  const baseSeed = personalYear2027 * 7 + moonSignIndex * 3 + sunSignIndex;
  const career2027 = 74 + ((baseSeed + 5) % 22);
  const love2027 = 72 + ((baseSeed + 11) % 24);
  const health2027 = 70 + ((baseSeed + 3) % 23);
  const spiritual2027 = 78 + ((baseSeed + 9) % 20);
  const wealth2027 = 73 + ((baseSeed + 7) % 23);

  const career2026 = Math.max(58, Math.min(92, career2027 - 8 + (personalYear2026 % 11)));
  const wealth2026 = Math.max(55, Math.min(90, wealth2027 - 9 + ((personalYear2026 * 2) % 11)));
  const love2026 = Math.max(60, Math.min(91, love2027 - 7 + ((personalYear2026 * 3) % 10)));
  const health2026 = Math.max(62, Math.min(90, health2027 - 5 + (personalYear2026 % 8)));
  const peace2026 = Math.max(55, Math.min(89, spiritual2027 - 10 + (personalYear2026 % 9)));

  const overall2027Score = Math.round((career2027 + love2027 + health2027 + wealth2027 + spiritual2027) / 5);

  const COLOR_PALETTE: LuckyColor[] = [
    {
      hex: '#F5C451',
      name: { en: 'Saffron Gold', hi: 'सुनहरा पीला', ta: 'தங்க மஞ்சள்', te: 'బంగారు పసుపు' },
      meaning: { en: 'Confidence & Prosperity', hi: 'आत्मविश्वास और समृद्धि', ta: 'நம்பிக்கை & வளம்', te: 'ఆత్మవిశ్వాసం & శ్రేయస్సు' },
    },
    {
      hex: '#8B5CF6',
      name: { en: 'Royal Violet', hi: 'शाही बैंगनी', ta: 'ஊதா நிறம்', te: 'రాయల్ వైలెట్' },
      meaning: { en: 'Intuition & Clarity', hi: 'अंतर्ज्ञान और स्पष्टता', ta: 'உள்ளுணர்வு & தெளிவு', te: 'అంతర్దృష్టి & స్పష్టత' },
    },
    {
      hex: '#2DD4BF',
      name: { en: 'Emerald Teal', hi: 'पन्ना हरा', ta: 'மரகத பச்சை', te: 'మరకత ఆకుపచ్చ' },
      meaning: { en: 'Growth & Healing', hi: 'विकास और स्वास्थ्य', ta: 'வளர்ச்சி & ஆரோக்கியம்', te: 'ఎదుగుదల & ఆరోగ్యం' },
    },
    {
      hex: '#F8FAFC',
      name: { en: 'Pearl White', hi: 'मोती सफ़ेद', ta: 'முத்து வெள்ளை', te: 'ముత్యపు తెలుపు' },
      meaning: { en: 'Peace & Emotional Balance', hi: 'शांति और संतुलन', ta: 'அமைதி & சமநிலை', te: 'శాంతి & సమతుల్యత' },
    },
    {
      hex: '#FB7185',
      name: { en: 'Coral Rose', hi: 'मूंगा गुलाबी', ta: 'பவள ரோஸ்', te: 'పగడపు గులాబీ' },
      meaning: { en: 'Harmony & Love', hi: 'प्रेम और सद्भाव', ta: 'அன்பு & ஒற்றுமை', te: 'ప్రేమ & సామరస్యం' },
    },
    {
      hex: '#38BDF8',
      name: { en: 'Celestial Blue', hi: 'आसमानी नीला', ta: 'வான நீலம்', te: 'ఆకాశ నీలం' },
      meaning: { en: 'Communication & Focus', hi: 'संवाद और एकाग्रता', ta: 'தொடர்பு & கவனம்', te: 'కమ్యూనికేషన్ & ఫోకస్' },
    },
  ];

  const c1 = COLOR_PALETTE[(personalYear2027 - 1) % COLOR_PALETTE.length];
  const c2 = COLOR_PALETTE[(personalYear2027 + moonSignIndex) % COLOR_PALETTE.length];
  const luckyColors = c1.hex === c2.hex ? [c1, COLOR_PALETTE[(personalYear2027 + 2) % COLOR_PALETTE.length]] : [c1, c2];

  const luckyNumbers = [
    personalYear2027,
    lifePath,
    reduceToSingleDigit(personalYear2027 + destinyNumber),
  ].filter((v, i, arr) => arr.indexOf(v) === i);
  if (luckyNumbers.length < 3) luckyNumbers.push(9);

  const m1 = ((personalYear2027 + 1) % 12) + 1;
  const m2 = ((personalYear2027 + 5) % 12) + 1;
  const m3 = ((personalYear2027 + 9) % 12) + 1;
  const cm1 = ((personalYear2027 + 3) % 12) + 1;
  const cm2 = ((personalYear2027 + 7) % 12) + 1;

  return {
    sunSignIndex,
    moonSignIndex,
    ascendantIndex,
    nakshatraIndex,
    planets,
    lifePath,
    destinyNumber,
    nameNumber,
    personalYear2026,
    personalYear2027,
    overall2027Score,
    domainScores: {
      career: career2027,
      love: love2027,
      health: health2027,
      spiritual: spiritual2027,
    },
    comparison: [
      { key: 'career', score2026: career2026, score2027: career2027 },
      { key: 'wealth', score2026: wealth2026, score2027: wealth2027 },
      { key: 'love', score2026: love2026, score2027: love2027 },
      { key: 'health', score2026: health2026, score2027: health2027 },
      { key: 'peace', score2026: peace2026, score2027: spiritual2027 },
    ],
    luckyColors,
    luckyNumbers,
    luckyDayIndex: (personalYear2027 + sunSignIndex) % 7,
    bestMonths: [m1, m2, m3].sort((a, b) => a - b),
    cautionMonths: [cm1, cm2].sort((a, b) => a - b),
  };
}

export function getPersonalYearInsight(py: number, lang: Language): {
  theme: string;
  mantra: string;
  career: string;
  love: string;
  health: string;
  spiritual: string;
  shiftNote: string;
  gem: string;
  quarters: [string, string, string, string];
} {
  const idx = ((py - 1) % 9) + 1;

  const DATA: Record<Language, Record<number, {
    theme: string;
    mantra: string;
    career: string;
    love: string;
    health: string;
    spiritual: string;
    shiftNote: string;
    gem: string;
    quarters: [string, string, string, string];
  }>> = {
    en: {
      1: {
        theme: 'Bold New Beginnings & Leadership',
        mantra: 'I initiate with courage and clarity.',
        career: 'Strong year to launch a venture, switch roles, or take visible leadership. Independent projects thrive.',
        love: 'Fresh energy enters your romantic life. Be clear about what you want instead of waiting passively.',
        health: 'High vitality; channel excess energy into morning workouts and steady hydration.',
        spiritual: 'Trust your own inner compass—2027 rewards self-reliance.',
        shiftNote: 'Moving out of a 9-year completion cycle in 2026, 2027 opens a brand-new 9-year chapter.',
        gem: 'Ruby / Sunstone',
        quarters: [
          'Set 2–3 bold goals and clear old clutter from 2026.',
          'Launch your main career or creative project; network actively.',
          'Refine finances and stay disciplined with routines.',
          'Harvest early wins and lock in long-term commitments.',
        ],
      },
      2: {
        theme: 'Partnerships, Diplomacy & Intuition',
        mantra: 'I grow through harmony and smart alliances.',
        career: 'Collaborations, mentors, and team wins beat solo hustling. Patience brings a key offer mid-year.',
        love: 'Deepening emotional bonds; ideal year for commitment, healing, or attracting a gentle partner.',
        health: 'Prioritize sleep, nervous-system calm, and gentle movement like yoga or walking.',
        spiritual: 'Your gut instinct is razor-sharp in 2027—listen to subtle signs.',
        shiftNote: 'Compared to 2026’s fast solo push, 2027 slows down the pace so relationships & quality catch up.',
        gem: 'Moonstone / Pearl',
        quarters: [
          'Strengthen key alliances and listen before making big decisions.',
          'Financial & relationship clarity arrives; sign agreements carefully.',
          'Protect your peace and avoid over-committing your time.',
          'Celebrate meaningful milestones with family and close partners.',
        ],
      },
      3: {
        theme: 'Creativity, Expression & Joy',
        mantra: 'My voice and creativity attract abundance.',
        career: 'Great year for content, marketing, teaching, design, and public visibility. Share your work boldly.',
        love: 'Playful, social energy—travel and shared hobbies spark romance.',
        health: 'Watch throat/stress fatigue; balance social nights with quiet recovery days.',
        spiritual: 'Journaling and creative expression unlock hidden breakthroughs.',
        shiftNote: '2026 demanded patience; 2027 brings lightness, visibility, and joyful momentum.',
        gem: 'Yellow Sapphire / Citrine',
        quarters: [
          'Start sharing ideas, writing, or building your personal brand.',
          'Social circle expands; unexpected opportunities arrive via friends.',
          'Stay focused—pick your top 2 creative projects instead of scattering energy.',
          'Travel, celebration, and strong year-end recognition.',
        ],
      },
      4: {
        theme: 'Strong Foundations & Wealth Building',
        mantra: 'Consistent daily habits build my empire.',
        career: 'Systems, certifications, real estate, and structured growth pay off handsomely.',
        love: 'Stability over drama—practical support and loyalty deepen trust.',
        health: 'Build a rock-solid sleep, posture, and nutrition routine.',
        spiritual: 'Grounding in nature keeps overthinking away.',
        shiftNote: 'After 2026’s expressive or shifting energy, 2027 anchors your finances and long-term security.',
        gem: 'Hessonite / Tiger’s Eye',
        quarters: [
          'Audit budgets, automate savings, and organize your workspace.',
          'Steady career execution; seniors notice your reliability.',
          'Avoid stubbornness—stay flexible if plans need minor tweaks.',
          'Property, long-term investment, or promotion rewards arrive.',
        ],
      },
      5: {
        theme: 'Freedom, Travel & Breakthrough Change',
        mantra: 'I embrace change with fearless curiosity.',
        career: 'Dynamic shifts—new roles, digital income, relocation, or exciting pivots.',
        love: 'Magnetic charm; keep communication honest so freedom and commitment coexist.',
        health: 'Stay active and adaptable; avoid erratic meal or sleep schedules.',
        spiritual: 'Travel and learning new philosophies expand your worldview.',
        shiftNote: 'If 2026 felt heavy or routine-bound, 2027 breaks the cage with fresh air and movement.',
        gem: 'Emerald / Green Aventurine',
        quarters: [
          'Upgrade your skills and say yes to new conversations.',
          'Travel or a major career pivot opens exciting doors.',
          'Double-check contracts and impulse spending.',
          'Consolidate the best changes into a sustainable lifestyle.',
        ],
      },
      6: {
        theme: 'Love, Home, Family & Prosperity',
        mantra: 'I nurture what matters and abundance flows.',
        career: 'Client trust, leadership with empathy, and steady financial comfort.',
        love: 'One of the strongest years for marriage, family harmony, and home upgrades.',
        health: 'Heart-centered calm; cook nourishing meals and protect work-life boundaries.',
        spiritual: 'Gratitude and service bring unexpected blessings.',
        shiftNote: '2026 brought change; 2027 brings warmth, domestic peace, and financial comfort.',
        gem: 'Diamond / Rose Quartz',
        quarters: [
          'Refresh your home space and reconnect with loved ones.',
          'Financial stability improves; great time for family milestones.',
          'Avoid taking on everyone else’s problems—keep healthy boundaries.',
          'Warm celebrations and deep emotional fulfillment.',
        ],
      },
      7: {
        theme: 'Wisdom, Strategy & Inner Mastery',
        mantra: 'Quiet focus reveals my highest path.',
        career: 'Research, tech, analytics, strategy, and behind-the-scenes mastery shine.',
        love: 'Seek depth and authenticity over surface-level chatter.',
        health: 'Meditation, digital detoxes, and gut health are your superpowers.',
        spiritual: 'A transformative year for self-discovery and spiritual clarity.',
        shiftNote: 'While 2026 focused on outer responsibilities, 2027 sharpens your intuition and strategic edge.',
        gem: 'Cat’s Eye / Amethyst',
        quarters: [
          'Reflect, study, and plan quietly without rushing.',
          'A sudden insight or mentor guides a smart career move.',
          'Solo retreats or learning trips recharge your spirit.',
          'Step back into the spotlight with crystal-clear confidence.',
        ],
      },
      8: {
        theme: 'Power, Recognition & Financial Harvest',
        mantra: 'I lead with integrity and attract lasting wealth.',
        career: 'Major year for promotions, business scaling, authority, and financial rewards.',
        love: 'Mutual respect and shared ambition strengthen your bond.',
        health: 'Manage work stress with strength training and scheduled rest.',
        spiritual: 'True power comes from fairness and generosity.',
        shiftNote: '2026’s quiet preparation turns into tangible results, authority, and income in 2027.',
        gem: 'Blue Sapphire / Black Tourmaline',
        quarters: [
          'Negotiate boldly and set clear financial targets.',
          'High career momentum; step into bigger responsibilities.',
          'Review investments and avoid ego clashes.',
          'Peak recognition, bonuses, or major business milestone.',
        ],
      },
      9: {
        theme: 'Completion, Wisdom & Global Reach',
        mantra: 'I release the past and step into my next level.',
        career: 'Wrap up old projects, teach/mentor others, or expand internationally.',
        love: 'Forgiveness and emotional maturity clear the path for genuine love.',
        health: 'Detox habits that drain you; prioritize restorative rest.',
        spiritual: 'Compassion and letting go make room for 2028’s fresh cycle.',
        shiftNote: '2026’s peak effort matures into wisdom, closure, and meaningful impact in 2027.',
        gem: 'Red Coral / Garnet',
        quarters: [
          'Let go of draining commitments and finish pending tasks.',
          'Broaden your reach—international or online connections grow.',
          'Emotional healing and clarity about who belongs in your future.',
          'Graceful closure and excitement for your next big chapter.',
        ],
      },
    },
    hi: {
      1: {
        theme: 'नई शुरुआत और नेतृत्व',
        mantra: 'मैं साहस और स्पष्टता के साथ आगे बढ़ता हूँ।',
        career: 'नया काम शुरू करने, प्रमोशन या नेतृत्व करने के लिए बेहतरीन वर्ष।',
        love: 'रिश्तों में नई ऊर्जा आएगी। अपनी भावनाएं स्पष्ट रखें।',
        health: 'ऊर्जा उच्च रहेगी; सुबह की एक्सरसाइज और पानी का ध्यान रखें।',
        spiritual: 'अपनी अंतरात्मा की आवाज पर भरोसा करें।',
        shiftNote: '2026 के समापन चक्र के बाद 2027 आपके लिए एक नया 9-वर्षीय अध्याय खोलता है।',
        gem: 'माणिक (Ruby) / सनस्टोन',
        quarters: [
          '2–3 बड़े लक्ष्य तय करें और पुरानी उलझनें छोड़ें।',
          'मुख्य करियर या प्रोजेक्ट लॉन्च करें।',
          'वित्त को व्यवस्थित करें और अनुशासन बनाए रखें।',
          'साल के अंत में सफलता और स्थिरता का आनंद लें।',
        ],
      },
      2: {
        theme: 'साझेदारी, संतुलन और अंतर्ज्ञान',
        mantra: 'सद्भाव और सही सहयोग से मेरी प्रगति होती है।',
        career: 'टीमवर्क और साझेदारी से बड़ा लाभ मिलेगा। धैर्य से अच्छे अवसर आएंगे।',
        love: 'रिश्तों में गहराई और भावनात्मक जुड़ाव बढ़ेगा।',
        health: 'नींद और मानसिक शांति को प्राथमिकता दें।',
        spiritual: '2027 में आपका अंतर्ज्ञान बहुत तेज रहेगा।',
        shiftNote: '2026 की तेज भागदौड़ के बाद 2027 संतुलन और रिश्तों को मजबूत करने का वर्ष है।',
        gem: 'मोती (Pearl) / मूनस्टोन',
        quarters: [
          'महत्वपूर्ण रिश्तों और साझेदारियों को मजबूत करें।',
          'करियर और पैसों में स्पष्टता आएगी।',
          'अनावश्यक तनाव से बचें और अपनी शांति बचाएं।',
          'परिवार के साथ सुखद उपलब्धियां मनाएं।',
        ],
      },
      3: {
        theme: 'रचनात्मकता, संवाद और आनंद',
        mantra: 'मेरी वाणी और रचनात्मकता समृद्धि लाती है।',
        career: 'मीडिया, शिक्षा, मार्केटिंग और रचनात्मक कार्यों में बड़ी सफलता।',
        love: 'खुशमिजाज और सामाजिक ऊर्जा; यात्रा से रिश्ते खिलेंगे।',
        health: 'थकान से बचें और आराम के लिए समय निकालें।',
        spiritual: 'लेखन और कला से मानसिक शांति मिलेगी।',
        shiftNote: '2026 के धैर्य के बाद 2027 हल्कापन और पहचान लेकर आता है।',
        gem: 'पुखराज (Yellow Sapphire)',
        quarters: [
          'अपने विचार और प्रतिभा दुनिया के सामने रखें।',
          'नए लोगों से जुड़ें; मित्रों से लाभ होगा।',
          'एक समय में 2 मुख्य लक्ष्यों पर ध्यान केंद्रित करें।',
          'यात्रा और सम्मान के साथ वर्ष का समापन।',
        ],
      },
      4: {
        theme: 'मजबूत नींव और धन निर्माण',
        mantra: 'निरंतर मेहनत से मेरा भविष्य सुरक्षित होता है।',
        career: 'सिस्टम, प्रॉपर्टी और अनुशासित कार्य से ठोस लाभ।',
        love: 'रिश्तों में स्थिरता और विश्वास बढ़ेगा।',
        health: 'नियमित दिनचर्या और पौष्टिक आहार अपनाएं।',
        spiritual: 'प्रकृति के करीब रहने से मन शांत रहेगा।',
        shiftNote: '2026 के बदलावों के बाद 2027 आपकी आर्थिक स्थिति को मजबूत करेगा।',
        gem: 'गोमेद (Hessonite)',
        quarters: [
          'बजट बनाएं और बचत को ऑटोमेट करें।',
          'कार्यक्षेत्र में आपकी विश्वसनीयता बढ़ेगी।',
          'जिद्दीपन से बचें और लचीलापन रखें।',
          'निवेश या प्रमोशन से बड़ा लाभ।',
        ],
      },
      5: {
        theme: 'स्वतंत्रता, यात्रा और बड़ा बदलाव',
        mantra: 'मैं हर नए बदलाव को आत्मविश्वास से अपनाता हूँ।',
        career: 'नया रोल, डिजिटल ग्रोथ या स्थान परिवर्तन के योग।',
        love: 'आकर्षण बढ़ेगा; रिश्तों में ईमानदार संवाद रखें।',
        health: 'खान-पान और नींद का समय नियमित रखें।',
        spiritual: 'यात्रा और नए ज्ञान से दृष्टिकोण व्यापक होगा।',
        shiftNote: 'यदि 2026 बंधा हुआ लगा, तो 2027 आपको नई आज़ादी और अवसर देगा।',
        gem: 'पन्ना (Emerald)',
        quarters: [
          'नए कौशल सीखें और नए अवसरों के लिए तैयार रहें।',
          'यात्रा या करियर में बड़ा सकारात्मक मोड़।',
          'खर्चों और अनुबंधों की जांच ध्यान से करें।',
          'साल के अंत तक नई जीवनशैली में स्थिरता।',
        ],
      },
      6: {
        theme: 'प्रेम, परिवार और सुख-समृद्धि',
        mantra: 'प्रेम और कृतज्ञता से मेरा जीवन समृद्ध होता है।',
        career: 'ग्राहकों का विश्वास और आर्थिक सुख में वृद्धि।',
        love: 'विवाह, परिवार और घर की खुशियों के लिए सर्वश्रेष्ठ वर्ष।',
        health: 'संतुलित भोजन और काम-जीवन संतुलन बनाए रखें।',
        spiritual: 'दूसरों की मदद और कृतज्ञता से आशीर्वाद मिलेगा।',
        shiftNote: '2026 के बदलावों के बाद 2027 घर-परिवार में सुख और आराम लाएगा।',
        gem: 'हीरा / रोज़ क्वार्ट्ज़',
        quarters: [
          'घर को संवारें और अपनों से जुड़ें।',
          'आर्थिक स्थिति बेहतर होगी; शुभ कार्य संभव।',
          'दूसरों की समस्याओं का बोझ खुद पर न लें।',
          'परिवार के साथ खुशियों भरा समापन।',
        ],
      },
      7: {
        theme: 'ज्ञान, रणनीति और आत्म-खोज',
        mantra: 'शांत एकाग्रता मुझे सही मार्ग दिखाती है।',
        career: 'रिसर्च, टेक और रणनीति से जुड़े कार्यों में विशेष सफलता।',
        love: 'गहरे और सच्चे रिश्तों को प्राथमिकता दें।',
        health: 'ध्यान (Meditation) और डिजिटल डिटॉक्स लाभकारी होगा।',
        spiritual: 'आध्यात्मिक उन्नति और आत्म-ज्ञान का वर्ष।',
        shiftNote: '2026 की बाहरी जिम्मेदारियों के बाद 2027 आपकी आंतरिक शक्ति को निखारेगा।',
        gem: 'लहसुनिया / अमेथिस्ट',
        quarters: [
          'जल्दबाजी न करें; शांत रहकर योजना बनाएं।',
          'किसी गुरु या अंतर्ज्ञान से सही दिशा मिलेगी।',
          'आत्म-चिंतन और सीखने के लिए समय निकालें।',
          'स्पष्ट आत्मविश्वास के साथ आगे बढ़ें।',
        ],
      },
      8: {
        theme: 'शक्ति, सम्मान और आर्थिक सफलता',
        mantra: 'मैं ईमानदारी से नेतृत्व कर समृद्धि आकर्षित करता हूँ।',
        career: 'प्रमोशन, व्यापार विस्तार और उच्च पद प्राप्ति के प्रबल योग।',
        love: 'आपसी सम्मान और साझा लक्ष्यों से रिश्ता मजबूत होगा।',
        health: 'कार्य के तनाव को योग और व्यायाम से संतुलित करें।',
        spiritual: 'न्याय और उदारता से सच्ची शक्ति मिलती है।',
        shiftNote: '2026 की मेहनत 2027 में ठोस धन और सम्मान के रूप में फल देगी।',
        gem: 'नीलम (Blue Sapphire)',
        quarters: [
          'स्पष्ट आर्थिक लक्ष्य तय करें और आत्मविश्वास से बात रखें।',
          'करियर में बड़ी जिम्मेदारी और तेज़ प्रगति।',
          'निवेश की समीक्षा करें और अहंकार से बचें।',
          'बोनस, सम्मान या व्यापारिक उपलब्धि।',
        ],
      },
      9: {
        theme: 'पूर्णता, उदारता और वैश्विक विस्तार',
        mantra: 'मैं पुराना छोड़कर नए भविष्य का स्वागत करता हूँ।',
        career: 'अधूरे कार्य पूरे करें; ऑनलाइन या विदेशी संपर्क बढ़ेंगे।',
        love: 'क्षमा और परिपक्वता से रिश्तों में शांति आएगी।',
        health: 'पुरानी थकावट से बाहर निकलें और पूरा आराम करें।',
        spiritual: 'करुणा और त्याग से 2028 के लिए रास्ता साफ होगा।',
        shiftNote: '2026 के प्रयास 2027 में परिपक्व होकर सार्थक परिणाम देंगे।',
        gem: 'मूंगा (Red Coral)',
        quarters: [
          'लंबित कार्यों को पूरा करें और अनावश्यक बोझ छोड़ें।',
          'नए और व्यापक नेटवर्क से जुड़ें।',
          'भावनात्मक स्पष्टता और मानसिक शांति।',
          'नए अध्याय की तैयारी के साथ शुभ समापन।',
        ],
      },
    },
    ta: {
      1: {
        theme: 'புதிய தொடக்கம் & தலைமைத்துவம்',
        mantra: 'தைரியத்துடனும் தெளிவுடனும் நான் முன்னேறுகிறேன்.',
        career: 'புதிய தொழில் தொடங்க அல்லது பதவி உயர்வு பெற சிறந்த ஆண்டு.',
        love: 'உறவுகளில் புதிய உற்சாகம் பிறக்கும். தெளிவாகப் பேசுங்கள்.',
        health: 'உடல் ஆற்றல் அதிகமாக இருக்கும்; காலை உடற்பயிற்சி அவசியம்.',
        spiritual: 'உங்கள் உள்ளுணர்வை நம்பி செயல்படுங்கள்.',
        shiftNote: '2026-ன் முடிவுக்குப் பிறகு 2027 ஒரு புதிய 9 ஆண்டு சுழற்சியைத் தொடங்குகிறது.',
        gem: 'மாணிக்கம் (Ruby)',
        quarters: [
          '2-3 பெரிய இலக்குகளை நிர்ணயித்து பழையவற்றை விடுங்கள்.',
          'முக்கிய தொழில் அல்லது திட்டத்தைத் தொடங்குங்கள்.',
          'நிதி ஒழுங்கை கடைப்பிடிக்கவும்.',
          'ஆண்டின் இறுதியில் நல்ல வெற்றியைப் பெறுவீர்கள்.',
        ],
      },
      2: {
        theme: 'கூட்டாண்மை, அமைதி & உள்ளுணர்வு',
        mantra: 'நல்லிணக்கமும் ஒத்துழைப்பும் என்னை உயர்த்தும்.',
        career: 'கூட்டு முயற்சி மற்றும் குழுப்பணியில் பெரிய வெற்றி கிடைக்கும்.',
        love: 'உறவுகளில் அன்பும் புரிதலும் ஆழமாகும்.',
        health: 'நல்ல தூக்கம் மற்றும் மன அமைதிக்கு முக்கியத்துவம் கொடுங்கள்.',
        spiritual: '2027-ல் உங்கள் உள்ளுணர்வு மிகத் துல்லியமாக இருக்கும்.',
        shiftNote: '2026-ன் வேகத்திற்குப் பிறகு 2027 உறவுகளையும் அமைதியையும் வலுப்படுத்தும்.',
        gem: 'முத்து (Pearl)',
        quarters: [
          'முக்கிய உறவுகளையும் கூட்டாண்மையையும் வலுப்படுத்துங்கள்.',
          'தொழில் மற்றும் நிதியில் தெளிவு பிறக்கும்.',
          'அதிக மன அழுத்தத்தைத் தவிர்க்கவும்.',
          'குடும்பத்துடன் மகிழ்ச்சியான தருணங்களைக் கொண்டாடுங்கள்.',
        ],
      },
      3: {
        theme: 'படைப்பாற்றல், பேச்சு & மகிழ்ச்சி',
        mantra: 'என் படைப்பாற்றல் செல்வத்தை ஈர்க்கிறது.',
        career: 'ஊடகம், கல்வி, கலை மற்றும் சந்தைப்படுத்தலில் சிறப்பான வளர்ச்சி.',
        love: 'மகிழ்ச்சியான மற்றும் சமூக உறவுகள் மலரும்.',
        health: 'போதுமான ஓய்வு எடுத்துக் கொள்ளுங்கள்.',
        spiritual: 'எழுத்து மற்றும் கலை மனதிற்கு மகிழ்ச்சி தரும்.',
        shiftNote: '2026-ன் பொறுமைக்குப் பிறகு 2027 அங்கீகாரத்தையும் மகிழ்ச்சியையும் தரும்.',
        gem: 'கனக புஷ்பராகம்',
        quarters: [
          'உங்கள் திறமைகளை வெளிப்படுத்தத் தொடங்குங்கள்.',
          'நண்பர்கள் மூலம் புதிய வாய்ப்புகள் வரும்.',
          'முக்கியமான 2 திட்டங்களில் மட்டும் கவனம் செலுத்துங்கள்.',
          'பயணம் மற்றும் பாராட்டுகளுடன் ஆண்டு முடியும்.',
        ],
      },
      4: {
        theme: 'வலுவான அடித்தளம் & செல்வ வளர்ச்சி',
        mantra: 'தொடர் முயற்சி என் எதிர்காலத்தை பாதுகாக்கும்.',
        career: 'ஒழுங்கான திட்டமிடல் மற்றும் சொத்து சேர்க்கையில் வெற்றி.',
        love: 'உறவுகளில் நம்பிக்கையும் நிலைத்தன்மையும் கூடும்.',
        health: 'சீரான உணவு மற்றும் உடற்பயிற்சியைப் பின்பற்றவும்.',
        spiritual: 'இயற்கையோடு நேரம் செலவிடுவது அமைதி தரும்.',
        shiftNote: '2026-ன் மாற்றங்களுக்குப் பிறகு 2027 உங்கள் நிதியை உறுதிப்படுத்தும்.',
        gem: 'கோமேதகம்',
        quarters: [
          'வரவு-செலவை ஒழுங்குபடுத்தி சேமிப்பைத் தொடங்குங்கள்.',
          'பணியிடத்தில் உங்கள் நம்பகத்தன்மை உயரும்.',
          'பிடிவாதத்தைத் தவிர்த்து நெகிழ்வுத்தன்மையுடன் இருங்கள்.',
          'முதலீடு அல்லது பதவி உயர்வு கிடைக்கும்.',
        ],
      },
      5: {
        theme: 'சுதந்திரம், பயணம் & புதிய மாற்றம்',
        mantra: 'புதிய மாற்றங்களை தைரியத்துடன் வரவேற்கிறேன்.',
        career: 'புதிய வேலை, டிஜிட்டல் வருமானம் அல்லது இடமாற்றம் ஏற்படலாம்.',
        love: 'உறவுகளில் வெளிப்படையான உரையாடல் அவசியம்.',
        health: 'உணவு மற்றும் தூக்க நேரத்தை சீராக வைத்திருங்கள்.',
        spiritual: 'பயணங்களும் புதிய கற்றலும் மனதை விரிவாக்கும்.',
        shiftNote: '2026 சலிப்பாக இருந்திருந்தால், 2027 புதிய சுதந்திரத்தைக் கொண்டுவரும்.',
        gem: 'மரகதம் (Emerald)',
        quarters: [
          'புதிய திறன்களைக் கற்றுக் கொள்ளுங்கள்.',
          'பயணம் அல்லது தொழிலில் நல்ல திருப்பம் ஏற்படும்.',
          'ஒப்பந்தங்கள் மற்றும் செலவுகளில் கவனம் தேவை.',
          'புதிய வாழ்க்கை முறையில் நிலைத்தன்மை பெறுவீர்கள்.',
        ],
      },
      6: {
        theme: 'அன்பு, குடும்பம் & செழிப்பு',
        mantra: 'அன்பும் நன்றியுணர்வும் என் வாழ்வை வளமாக்கும்.',
        career: 'வாடிக்கையாளர் நம்பிக்கை மற்றும் நிலையான வருமானம் உயரும்.',
        love: 'திருமணம் மற்றும் குடும்ப மகிழ்ச்சிக்கு மிகச் சிறந்த ஆண்டு.',
        health: 'வேலை-வாழ்க்கை சமநிலையைப் பேணுங்கள்.',
        spiritual: 'பிறருக்கு உதவுவது மன நிறைவைத் தரும்.',
        shiftNote: '2026-ன் மாற்றங்களுக்குப் பிறகு 2027 குடும்ப அமைதியைத் தரும்.',
        gem: 'வைரம் / ரோஸ் குவார்ட்ஸ்',
        quarters: [
          'வீட்டை அழகுபடுத்தி குடும்பத்துடன் இணையுங்கள்.',
          'நிதி நிலைமை மேம்படும்; சுப காரியங்கள் நடக்கும்.',
          'பிறர் சுமைகளை நீங்களே சுமக்காதீர்கள்.',
          'மகிழ்ச்சியான குடும்ப நிகழ்வுகளுடன் ஆண்டு முடியும்.',
        ],
      },
      7: {
        theme: 'அறிவு, உத்தி & ஆன்மீக தெளிவு',
        mantra: 'அமைதியான சிந்தனை எனக்கு சரியான வழியைக் காட்டும்.',
        career: 'ஆராய்ச்சி, தொழில்நுட்பம் மற்றும் திட்டமிடலில் வெற்றி.',
        love: 'ஆழமான மற்றும் உண்மையான உறவுகளை நாடுவீர்கள்.',
        health: 'தியானம் மற்றும் ஓய்வு மிகவும் பயனுள்ளதாக இருக்கும்.',
        spiritual: 'தன்னையறிதலுக்கும் ஆன்மீக வளர்ச்சிக்கும் சிறந்த ஆண்டு.',
        shiftNote: '2026-ன் வெளிப்புறப் பொறுப்புகளுக்குப் பிறகு 2027 உள் வலிமையை வளர்க்கும்.',
        gem: 'வைடூரியம் / அமேதிஸ்ட்',
        quarters: [
          'அவசரப்படாமல் அமைதியாகத் திட்டமிடுங்கள்.',
          'நல்ல ஆலோசனை மூலம் சரியான முடிவு எடுப்பீர்கள்.',
          'கற்றல் மற்றும் தியானத்திற்கு நேரம் ஒதுக்குங்கள்.',
          'தெளிவான நம்பிக்கையுடன் முன்னேறுவீர்கள்.',
        ],
      },
      8: {
        theme: 'அதிகாரம், புகழ் & நிதி வெற்றி',
        mantra: 'நேர்மையுடன் செயல்பட்டு பெரும் செல்வத்தை ஈர்க்கிறேன்.',
        career: 'பதவி உயர்வு, தொழில் விரிவாக்கம் மற்றும் பெரிய வருமானம்.',
        love: 'பரஸ்பர மரியாதை உறவை வலுப்படுத்தும்.',
        health: 'வேலை அழுத்தத்தை உடற்பயிற்சி மூலம் குறையுங்கள்.',
        spiritual: 'நேர்மையும் ஈகையும் உண்மையான பலத்தைத் தரும்.',
        shiftNote: '2026-ன் உழைப்பு 2027-ல் பெரிய செல்வமாகவும் புகழாகவும் மாறும்.',
        gem: 'நீலக்கல் (Blue Sapphire)',
        quarters: [
          'தெளிவான நிதி இலக்குகளை நிர்ணயிக்கவும்.',
          'தொழிலில் பெரிய பொறுப்புகள் தேடி வரும்.',
          'முதலீடுகளை சரிபார்க்கவும்; ஈகோவைத் தவிர்க்கவும்.',
          'சிறந்த அங்கீகாரம் மற்றும் வருமானம் கிடைக்கும்.',
        ],
      },
      9: {
        theme: 'நிறைவு, கருணை & உலகளாவிய வளர்ச்சி',
        mantra: 'பழையதை விட்டு புதிய உயரத்திற்குச் செல்கிறேன்.',
        career: 'நிலுவையில் உள்ள பணிகளை முடித்து வெளிநாட்டுத் தொடர்புகளைப் பெறுவீர்கள்.',
        love: 'மன்னிப்பும் பக்குவமும் உறவுகளில் அமைதியைத் தரும்.',
        health: 'பழைய சோர்விலிருந்து விடுபட்டு ஓய்வு எடுங்கள்.',
        spiritual: 'கருணையும் விட்டுக்கொடுத்தலும் 2028-க்கு வழிவகுக்கும்.',
        shiftNote: '2026-ன் முயற்சிகள் 2027-ல் முழுமையான பலனைத் தரும்.',
        gem: 'பவளம் (Red Coral)',
        quarters: [
          'நிலுவைப் பணிகளை முடித்து சுமையைக் குறையுங்கள்.',
          'உங்கள் தொடர்பு வட்டம் விரிவடையும்.',
          'மனத் தெளிவும் உணர்ச்சி அமைதியும் கிடைக்கும்.',
          'புதிய அத்தியாயத்திற்குத் தயாராகி ஆண்டு முடியும்.',
        ],
      },
    },
    te: {
      1: {
        theme: 'కొత్త ఆరంభాలు & నాయకత్వం',
        mantra: 'ధైర్యం మరియు స్పష్టతతో నేను ముందుకు సాగుతాను.',
        career: 'కొత్త వ్యాపారం ప్రారంభించడానికి లేదా పదోన్నతికి అద్భుతమైన సంవత్సరం.',
        love: 'సంబంధాలలో కొత్త ఉత్సాహం వస్తుంది. స్పష్టంగా మాట్లాడండి.',
        health: 'శక్తి ఎక్కువగా ఉంటుంది; ఉదయం వ్యాయామం చేయండి.',
        spiritual: 'మీ అంతరాత్మను నమ్మి ముందడుగు వేయండి.',
        shiftNote: '2026 ముగింపు తర్వాత 2027 మీకు కొత్త 9 ఏళ్ల అధ్యాయాన్ని ప్రారంభిస్తుంది.',
        gem: 'మాణిక్యం (Ruby)',
        quarters: [
          '2-3 పెద్ద లక్ష్యాలను పెట్టుకుని పాతవాటిని వదిలేయండి.',
          'మీ ప్రధాన కెరీర్ ప్రాజెక్టును ప్రారంభించండి.',
          'ఆర్థిక క్రమశిక్షణను పాటించండి.',
          'సంవత్సరాంతంలో మంచి విజయాన్ని పొందుతారు.',
        ],
      },
      2: {
        theme: 'భాగస్వామ్యం, శాంతి & అంతర్దృష్టి',
        mantra: 'సామరస్యం మరియు సహకారంతో నేను ఎదుగుతాను.',
        career: 'టీమ్ వర్క్ మరియు భాగస్వామ్యాలతో గొప్ప లాభాలు వస్తాయి.',
        love: 'ప్రేమ మరియు కుటుంబ బంధాలు మరింత బలపడతాయి.',
        health: 'నిద్ర మరియు మానసిక ప్రశాంతతకు ప్రాధాన్యత ఇవ్వండి.',
        spiritual: '2027 లో మీ అంతర్దృష్టి చాలా బలంగా ఉంటుంది.',
        shiftNote: '2026 వేగం తర్వాత 2027 సంబంధాలను మరియు సమతుల్యతను బలపరుస్తుంది.',
        gem: 'ముత్యం (Pearl)',
        quarters: [
          'ముఖ్యమైన సంబంధాలు మరియు భాగస్వామ్యాలను బలపరుచుకోండి.',
          'కెరీర్ మరియు ఆర్థిక విషయాల్లో స్పష్టత వస్తుంది.',
          'అనవసర ఒత్తిడిని తగ్గించుకోండి.',
          'కుటుంబంతో ఆనందకరమైన విజయాలు జరుపుకుంటారు.',
        ],
      },
      3: {
        theme: 'సృజనాత్మకత, వ్యక్తీకరణ & ఆనందం',
        mantra: 'నా సృజనాత్మకత సంపదను ఆకర్షిస్తుంది.',
        career: 'మీడియా, విద్య, మార్కెటింగ్ మరియు కళా రంగాల్లో మంచి పురోగతి.',
        love: 'సంతోషకరమైన మరియు సామాజిక శక్తి; ప్రయాణాలతో బంధాలు మెరుగుపడతాయి.',
        health: 'తగినంత విశ్రాంతి తీసుకోవడం మర్చిపోవద్దు.',
        spiritual: 'రచన మరియు కళలు మనసుకు ఆనందాన్ని ఇస్తాయి.',
        shiftNote: '2026 సహనం తర్వాత 2027 గుర్తింపు మరియు ఆనందాన్ని తెస్తుంది.',
        gem: 'పుష్యరాగం (Yellow Sapphire)',
        quarters: [
          'మీ ఆలోచనలను మరియు ప్రతిభను ప్రపంచానికి చూపించండి.',
          'స్నేహితుల ద్వారా కొత్త అవకాశాలు వస్తాయి.',
          'ముఖ్యమైన 2 ప్రాజెక్టులపైనే దృష్టి పెట్టండి.',
          'ప్రయాణం మరియు ప్రశంసలతో సంవత్సరం ముగుస్తుంది.',
        ],
      },
      4: {
        theme: 'బలమైన పునాది & సంపద నిర్మాణం',
        mantra: 'క్రమశిక్షణ గల అలవాట్లు నా భవిష్యత్తును నిర్మిస్తాయి.',
        career: 'స్థిరాస్తి, ప్రణాళిక మరియు కష్టపడి పనిచేయడం ద్వారా మంచి ఫలితాలు.',
        love: 'సంబంధాలలో నమ్మకం మరియు స్థిరత్వం పెరుగుతాయి.',
        health: 'సరైన ఆహారం మరియు నిద్ర సమయాన్ని పాటించండి.',
        spiritual: 'ప్రకృతితో గడపడం వల్ల మనసు ప్రశాంతంగా ఉంటుంది.',
        shiftNote: '2026 మార్పుల తర్వాత 2027 మీ ఆర్థిక స్థితిని బలపరుస్తుంది.',
        gem: 'గోమేధికం',
        quarters: [
          'బడ్జెట్ వేసుకుని పొదుపును ప్రారంభించండి.',
          'పనిలో మీ నమ్మకమైన పనితీరుకు గుర్తింపు లభిస్తుంది.',
          'మొండితనం వీడి సర్దుబాటుతో ఉండండి.',
          'పెట్టుబడులు లేదా పదోన్నతి ద్వారా లాభం.',
        ],
      },
      5: {
        theme: 'స్వేచ్ఛ, ప్రయాణం & కొత్త మార్పు',
        mantra: 'నేను కొత్త మార్పులను ధైర్యంగా స్వాగతిస్తాను.',
        career: 'కొత్త ఉద్యోగం, డిజిటల్ ఆదాయం లేదా స్థాన మార్పుకు అవకాశం.',
        love: 'సంబంధాలలో నిజాయితీగా మాట్లాడటం అవసరం.',
        health: 'ఆహారం మరియు నిద్ర వేళలను క్రమబద్ధం చేసుకోండి.',
        spiritual: 'ప్రయాణాలు మరియు కొత్త విషయాలు నేర్చుకోవడం మేలు చేస్తుంది.',
        shiftNote: '2026 సాధారణంగా అనిపిస్తే, 2027 కొత్త స్వేచ్ఛ మరియు అవకాశాలను ఇస్తుంది.',
        gem: 'పచ్చ (Emerald)',
        quarters: [
          'కొత్త నైపుణ్యాలను నేర్చుకోండి.',
          'ప్రయాణం లేదా కెరీర్‌లో మంచి మలుపు తిరుగుతుంది.',
          'ఒప్పందాలు మరియు ఖర్చుల విషయంలో జాగ్రత్త.',
          'కొత్త జీవనశైలిలో స్థిరపడతారు.',
        ],
      },
      6: {
        theme: 'ప్రేమ, కుటుంబం & శ్రేయస్సు',
        mantra: 'ప్రేమ మరియు కృతజ్ఞతతో నా జీవితం సమృద్ధి చెందుతుంది.',
        career: 'కస్టమర్ల నమ్మకం మరియు స్థిరమైన ఆర్థిక వృద్ధి.',
        love: 'వివాహం మరియు కుటుంబ ఆనందానికి అత్యుత్తమ సంవత్సరం.',
        health: 'పని మరియు వ్యక్తిగత జీవితాన్ని సమతుల్యం చేయండి.',
        spiritual: 'ఇతరులకు సహాయం చేయడం వల్ల మానసిక తృప్తి లభిస్తుంది.',
        shiftNote: '2026 మార్పుల తర్వాత 2027 కుటుంబంలో శాంతి మరియు ఆనందాన్ని తెస్తుంది.',
        gem: 'వజ్రం / రోజ్ క్వార్ట్జ్',
        quarters: [
          'ఇంటిని అందంగా మార్చుకుని కుటుంబంతో కలవండి.',
          'ఆర్థిక స్థితి మెరుగుపడుతుంది; శుభకార్యాలు జరుగుతాయి.',
          'ఇతరుల బాధ్యతలను మీపై వేసుకోకండి.',
          'ఆనందకరమైన వేడుకలతో సంవత్సరం ముగుస్తుంది.',
        ],
      },
      7: {
        theme: 'జ్ఞానం, వ్యూహం & అంతర్గత శక్తి',
        mantra: 'ప్రశాంతమైన ఏకాగ్రత నాకు సరైన మార్గాన్ని చూపుతుంది.',
        career: 'పరిశోధన, టెక్నాలజీ మరియు వ్యూహాత్మక పనులలో విజయం.',
        love: 'లోతైన మరియు నిజమైన బంధాలను కోరుకుంటారు.',
        health: 'ధ్యానం మరియు డిజిటల్ విరామం చాలా మేలు చేస్తాయి.',
        spiritual: 'ఆత్మశోధన మరియు ఆధ్యాత్మిక ఎదుగుదలకు మంచి సంవత్సరం.',
        shiftNote: '2026 బాహ్య బాధ్యతల తర్వాత 2027 మీ అంతర్గత శక్తిని పెంచుతుంది.',
        gem: 'వైడూర్యం / అమెథిస్ట్',
        quarters: [
          'తొందరపడకుండా ప్రశాంతంగా ప్రణాళిక వేయండి.',
          'మంచి సలహాతో సరైన కెరీర్ నిర్ణయం తీసుకుంటారు.',
          'అధ్యయనం మరియు ధ్యానానికి సమయం కేటాయించండి.',
          'పూర్తి ఆత్మవిశ్వాసంతో ముందుకు సాగుతారు.',
        ],
      },
      8: {
        theme: 'అధికారం, గుర్తింపు & ఆర్థిక విజయం',
        mantra: 'నిజాయితీతో నాయకత్వం వహించి సంపదను ఆకర్షిస్తాను.',
        career: 'పదోన్నతి, వ్యాపార విస్తరణ మరియు భారీ ఆర్థిక లాభాలు.',
        love: 'పరస్పర గౌరవం బంధాన్ని బలపరుస్తుంది.',
        health: 'పని ఒత్తిడిని వ్యాయామంతో తగ్గించుకోండి.',
        spiritual: 'న్యాయం మరియు దాతృత్వం నిజమైన బలాన్ని ఇస్తాయి.',
        shiftNote: '2026 కష్టం 2027 లో డబ్బు మరియు గౌరవంగా ఫలిస్తుంది.',
        gem: 'నీలం (Blue Sapphire)',
        quarters: [
          'స్పష్టమైన ఆర్థిక లక్ష్యాలను నిర్దేశించుకోండి.',
          'కెరీర్‌లో పెద్ద బాధ్యతలు మరియు వేగవంతమైన ప్రగతి.',
          'పెట్టుబడులను సమీక్షించండి; అహంభావానికి దూరంగా ఉండండి.',
          'మంచి గుర్తింపు మరియు ఆర్థిక లాభాలు పొందుతారు.',
        ],
      },
      9: {
        theme: 'పరిపూర్ణత, కరుణ & విస్తరణ',
        mantra: 'గతాన్ని వదిలి కొత్త స్థాయిలోకి అడుగుపెడుతున్నాను.',
        career: 'పాత పనులను పూర్తి చేసి అంతర్జాతీయ/ఆన్‌లైన్ పరిచయాలను పెంచుకుంటారు.',
        love: 'క్షమ మరియు పరిపక్వతతో బంధాల్లో శాంతి నెలకొంటుంది.',
        health: 'పాత అలసట నుండి బయటపడి విశ్రాంతి తీసుకోండి.',
        spiritual: 'దయ మరియు త్యాగభావం 2028 కి మార్గం సుగమం చేస్తాయి.',
        shiftNote: '2026 ప్రయత్నాలు 2027 లో పరిపక్వమై మంచి ఫలితాలను ఇస్తాయి.',
        gem: 'పగడం (Red Coral)',
        quarters: [
          'పెండింగ్ పనులను పూర్తి చేసి భారాన్ని తగ్గించుకోండి.',
          'మీ నెట్‌వర్క్ మరింత విస్తరిస్తుంది.',
          'భావోద్వేగ స్పష్టత మరియు మానసిక శాంతి లభిస్తాయి.',
          'కొత్త అధ్యాయానికి సిద్ధమవుతూ సంవత్సరం ముగుస్తుంది.',
        ],
      },
    },
  };

  return DATA[lang][idx] || DATA.en[idx];
}

export function generateDetailedSummary(
  birth: BirthInput,
  report: AstroReport,
  lang: Language
): string {
  const insight = getPersonalYearInsight(report.personalYear2027, lang);
  const name = birth.name.trim() || 'Explorer';
  const sunSign = ZODIAC_SIGNS[report.sunSignIndex].western[lang];
  const moonSign = ZODIAC_SIGNS[report.moonSignIndex].vedic[lang];
  const lagna = ZODIAC_SIGNS[report.ascendantIndex].vedic[lang];
  const nakshatra = NAKSHATRAS[report.nakshatraIndex];
  const jup = report.planets.find((p) => p.id === 'jupiter');
  const sat = report.planets.find((p) => p.id === 'saturn');
  const ven = report.planets.find((p) => p.id === 'venus');
  const mar = report.planets.find((p) => p.id === 'mars');
  const bestM = formatMonths(report.bestMonths, lang);
  const cautionM = formatMonths(report.cautionMonths, lang);
  const color1 = report.luckyColors[0];
  const color2 = report.luckyColors[1];
  const luckyDay = formatDay(report.luckyDayIndex, lang);

  if (lang === 'hi') {
    return `${name} के लिए 2027 का संपूर्ण ज्योतिष एवं अंकशास्त्र सारांश

1. जन्म कुंडली और ग्रहों का आधार:
${birth.dob} (${birth.place}) के अनुसार आपकी सूर्य राशि ${sunSign}, चंद्र राशि ${moonSign}, लग्न ${lagna} और जन्म नक्षत्र ${nakshatra} है। आपकी कुंडली में बृहस्पति (गुरु) ${jup?.house ?? 1}वें भाव में, शनि ${sat?.house ?? 1}वें भाव में, मंगल ${mar?.house ?? 1}वें भाव में और शुक्र ${ven?.house ?? 1}वें भाव में स्थित हैं। गुरु की यह स्थिति 2027 में आपके ज्ञान, निर्णय क्षमता और दीर्घकालिक अवसरों को दिशा देगी, जबकि शनि का प्रभाव आपको अनुशासन और धैर्य के साथ मजबूत नींव बनाने की प्रेरणा देगा। आपका समग्र 2027 कॉस्मिक स्कोर ${report.overall2027Score}% है और इस वर्ष का मुख्य विषय "${insight.theme}" है।

2. 2026 बनाम 2027 — क्या बदल रहा है?:
सार्वभौमिक रूप से 2026 अंक 1 (नई शुरुआत और अकेले प्रयास) का वर्ष था, जबकि 2027 मास्टर अंक 11/2 (सहयोग, अंतर्ज्ञान और संतुलन) का वर्ष है। आपके व्यक्तिगत अंकशास्त्र में आपका वर्ष ${report.personalYear2026} से बदलकर ${report.personalYear2027} में प्रवेश कर रहा है। ${insight.shiftNote} जहाँ 2026 में आपको कई चीजों की बुनियाद अकेले रखनी पड़ी, वहीं 2027 में सही लोगों का साथ, स्मार्ट साझेदारी और शांत रणनीति आपको कहीं बेहतर परिणाम देगी। विशेष रूप से करियर, मानसिक शांति और आर्थिक स्थिरता में 2026 की तुलना में स्पष्ट सुधार दिखाई देता है।

3. करियर, धन और कार्यक्षेत्र (2027):
${insight.career} ${jup?.house ?? 1}वें भाव के गुरु और ${report.personalYear2027} व्यक्तिगत वर्ष के संयोग से वर्ष की पहली छमाही योजना और कौशल बढ़ाने के लिए उत्तम है, जबकि मध्य वर्ष के बाद पदोन्नति, नए प्रोजेक्ट या आय के अतिरिक्त स्रोत बनने के प्रबल योग हैं। बड़े वित्तीय निवेश या अनुबंध पर हस्ताक्षर करने के लिए ${bestM} के महीने सबसे शुभ रहेंगे। ${cautionM} के महीनों में जल्दबाजी में खर्च करने या बिना पढ़े किसी समझौते से बचें।

4. प्रेम, परिवार और रिश्ते:
${insight.love} शुक्र की ${ven?.house ?? 1}वें भाव में स्थिति दर्शाती है कि 2027 में दिखावे से अधिक ईमानदार संवाद और भावनात्मक सुरक्षा महत्वपूर्ण रहेगी। विवाहित जातकों और रिलेशनशिप में रह रहे लोगों के लिए आपसी समझ बढ़ाने और परिवार के साथ यात्रा करने के सुंदर अवसर बनेंगे। अविवाहित लोगों के लिए किसी भरोसेमंद या परिपक्व व्यक्ति से जुड़ाव संभव है।

5. स्वास्थ्य, ऊर्जा और मानसिक संतुलन:
${insight.health} ${insight.spiritual} मंगल के ${mar?.house ?? 1}वें भाव में होने से ऊर्जा तो अच्छी रहेगी, लेकिन काम के दबाव में नींद और पाचन को नजरअंदाज न करें। रोज़ सुबह 15–20 मिनट प्राणायाम, वॉक या ध्यान आपको पूरे वर्ष केंद्रित रखेगा। आपका पावर मंत्र है: "${insight.mantra}"

6. अंकशास्त्र, शुभ रंग और 2027 की त्रैमासिक योजना:
आपका मूलांक ${report.lifePath}, भाग्यांक ${report.destinyNumber} और नामांक ${report.nameNumber} है। 2027 में आपका शुभ दिन ${luckyDay}, शुभ अंक ${report.luckyNumbers.join(', ')}, और अनुकूल रत्न/तत्व ${insight.gem} है। इस वर्ष ${color1.name.hi} (${color1.meaning.hi}) और ${color2.name.hi} (${color2.meaning.hi}) रंगों का अधिक उपयोग करें।
• पहली तिमाही (जनवरी–मार्च 2027): ${insight.quarters[0]}
• दूसरी तिमाही (अप्रैल–जून 2027): ${insight.quarters[1]}
• तीसरी तिमाही (जुलाई–सितंबर 2027): ${insight.quarters[2]}
• चौथी तिमाही (अक्टूबर–दिसंबर 2027): ${insight.quarters[3]}`;
  }

  if (lang === 'ta') {
    return `${name} அவர்களுக்கான 2027 முழுமையான ஜோதிட & எண் கணித சுருக்கம்

1. ஜாதக அமைப்பு & கிரக நிலை:
${birth.dob} (${birth.place}) அடிப்படையில் உங்கள் சூரிய ராசி ${sunSign}, சந்திர ராசி ${moonSign}, லக்னம் ${lagna} மற்றும் நட்சத்திரம் ${nakshatra} ஆகும். உங்கள் ஜாதகத்தில் குரு (வியாழன்) ${jup?.house ?? 1}-ம் வீட்டிலும், சனி ${sat?.house ?? 1}-ம் வீட்டிலும், செவ்வாய் ${mar?.house ?? 1}-ம் வீட்டிலும், சுக்கிரன் ${ven?.house ?? 1}-ம் வீட்டிலும் அமர்ந்துள்ளனர். 2027-ல் உங்கள் ஒட்டுமொத்த அதிர்ஷ்ட மதிப்பெண் ${report.overall2027Score}% ஆகும். இந்த ஆண்டின் முக்கிய கரு: "${insight.theme}".

2. 2026 vs 2027 ஒப்பீடு:
2026-ம் ஆண்டு உலகளாவிய எண் 1 (புதிய முயற்சிகள்) ஆண்டாக இருந்தது; 2027-ம் ஆண்டு மாஸ்டர் எண் 11/2 (ஒத்துழைப்பு, உள்ளுணர்வு & சமநிலை) ஆண்டாக அமைகிறது. உங்கள் தனிப்பட்ட ஆண்டு ${report.personalYear2026}-லிருந்து ${report.personalYear2027}-க்கு மாறுகிறது. ${insight.shiftNote} 2026-ஐ விட 2027-ல் தொழில் மற்றும் மன அமைதியில் சிறந்த முன்னேற்றம் காணப்படும்.

3. தொழில், நிதி & வளர்ச்சி:
${insight.career} ${bestM} மாதங்கள் புதிய ஒப்பந்தங்கள், வேலை மாற்றம் மற்றும் முதலீடுகளுக்கு மிகவும் சாதகமானவை. ${cautionM} மாதங்களில் அவசர முடிவுகளையும் தேவையற்ற செலவுகளையும் தவிர்ப்பது நல்லது.

4. காதல், குடும்பம் & உறவுகள்:
${insight.love} சுக்கிரனின் ${ven?.house ?? 1}-ம் வீட்டு அமைப்பு உறவுகளில் வெளிப்படையான பேச்சையும் பரஸ்பர மரியாதையையும் ஊக்குவிக்கிறது. குடும்பத்துடன் மகிழ்ச்சியான நிகழ்வுகள் மற்றும் பயணங்கள் அமையும்.

5. ஆரோக்கியம் & மன வளர்ச்சி:
${insight.health} ${insight.spiritual} தினசரி நடைப்பயிற்சி, சீரான தூக்கம் மற்றும் தியானம் உங்கள் ஆற்றலை சீராக வைத்திருக்கும். உங்கள் 2027 சக்தி மந்திரம்: "${insight.mantra}"

6. எண் கணிதம், அதிர்ஷ்ட நிறங்கள் & காலாண்டு திட்டம்:
உங்கள் பிறப்பு எண் ${report.lifePath}, விதி எண் ${report.destinyNumber}, பெயர் எண் ${report.nameNumber}. அதிர்ஷ்ட நாள் ${luckyDay}, அதிர்ஷ்ட எண்கள் ${report.luckyNumbers.join(', ')}, சிறந்த கல் ${insight.gem}. 2027-ல் ${color1.name.ta} மற்றும் ${color2.name.ta} நிறங்களை அதிகம் பயன்படுத்துங்கள்.
• Q1 (ஜன–மார் 2027): ${insight.quarters[0]}
• Q2 (ஏப்–ஜூன் 2027): ${insight.quarters[1]}
• Q3 (ஜூலை–செப் 2027): ${insight.quarters[2]}
• Q4 (அக்–டிச 2027): ${insight.quarters[3]}`;
  }

  if (lang === 'te') {
    return `${name} కోసం 2027 సంపూర్ణ జ్యోతిష్య & సంఖ్యాశాస్త్ర సారాంశం

1. జన్మ కుండలి & గ్రహ స్థితులు:
${birth.dob} (${birth.place}) ప్రకారం మీ సూర్య రాశి ${sunSign}, చంద్ర రాశి ${moonSign}, లగ్నం ${lagna} మరియు నక్షత్రం ${nakshatra}. మీ కుండలిలో గురుడు ${jup?.house ?? 1}వ భావంలో, శని ${sat?.house ?? 1}వ భావంలో, కుజుడు ${mar?.house ?? 1}వ భావంలో మరియు శుక్రుడు ${ven?.house ?? 1}వ భావంలో ఉన్నారు. 2027 లో మీ కాస్మిక్ స్కోర్ ${report.overall2027Score}% మరియు ప్రధాన థీమ్: "${insight.theme}".

2. 2026 vs 2027 పోలిక:
2026 విశ్వవ్యాప్త సంఖ్య 1 (కొత్త ఆరంభాలు) కాగా, 2027 మాస్టర్ సంఖ్య 11/2 (భాగస్వామ్యం, అంతర్దృష్టి & సమతుల్యత) సంవత్సరం. మీ వ్యక్తిగత సంవత్సరం ${report.personalYear2026} నుండి ${report.personalYear2027} కు మారుతోంది. ${insight.shiftNote} 2026 తో పోలిస్తే 2027 లో కెరీర్ మరియు మానసిక ప్రశాంతతలో స్పష్టమైన పురోగతి కనిపిస్తుంది.

3. కెరీర్, ఆర్థికం & వ్యాపారం:
${insight.career} ముఖ్యమైన ఆర్థిక నిర్ణయాలు మరియు కొత్త ఒప్పందాలకు ${bestM} నెలలు అత్యంత అనుకూలం. ${cautionM} నెలల్లో తొందరపాటు ఖర్చులు మరియు రిస్క్‌లకు దూరంగా ఉండండి.

4. ప్రేమ, కుటుంబం & సంబంధాలు:
${insight.love} ${ven?.house ?? 1}వ భావంలోని శుక్రుడు సంబంధాలలో నిజాయితీ మరియు పరస్పర గౌరవాన్ని పెంచుతాడు. కుటుంబంతో ఆనందకరమైన సమయం గడుపుతారు.

5. ఆరోగ్యం & మానసిక శక్తి:
${insight.health} ${insight.spiritual} ప్రతిరోజూ కొంత సమయం వ్యాయామం మరియు ధ్యానం చేయడం వల్ల శక్తి స్థిరంగా ఉంటుంది. మీ 2027 శక్తి మంత్రం: "${insight.mantra}"

6. సంఖ్యాశాస్త్రం, అదృష్ట రంగులు & త్రైమాసిక ప్రణాళిక:
మీ జన్మ సంఖ్య ${report.lifePath}, భాగ్య సంఖ్య ${report.destinyNumber}, నామ సంఖ్య ${report.nameNumber}. శుభ దినం ${luckyDay}, అదృష్ట సంఖ్యలు ${report.luckyNumbers.join(', ')}, అనుకూల రత్నం ${insight.gem}. 2027 లో ${color1.name.te} మరియు ${color2.name.te} రంగులను ఎక్కువగా ఉపయోగించండి.
• Q1 (జన–మార్చి 2027): ${insight.quarters[0]}
• Q2 (ఏప్రి–జూన్ 2027): ${insight.quarters[1]}
• Q3 (జులై–సెప్టెం 2027): ${insight.quarters[2]}
• Q4 (అక్టో–డిసెం 2027): ${insight.quarters[3]}`;
  }

  // English (550–750 words detailed narrative summary)
  return `2027 Cosmic & Numerology Summary for ${name}

1. Your Birth Chart Foundation & Key Graha Placements
Based on your birth details (${birth.dob} at ${birth.tobUnknown ? '12:00 PM (solar noon)' : birth.tob} in ${birth.place}), your Sun Sign is ${sunSign}, your Vedic Moon Sign (Rashi) is ${moonSign}, your Ascendant (Lagna) is ${lagna}, and your birth Nakshatra is ${nakshatra}. In your Kundli, Jupiter (Guru) sits in House ${jup?.house ?? 1}, Saturn (Shani) in House ${sat?.house ?? 1}, Mars (Mangal) in House ${mar?.house ?? 1}, and Venus (Shukra) in House ${ven?.house ?? 1}. Together, Jupiter’s placement expands your wisdom and long-term opportunities in 2027, while Saturn’s placement rewards steady discipline, patience, and structured execution. Overall, your 2027 Cosmic Alignment Score stands at ${report.overall2027Score}%, guided by the core theme: "${insight.theme}".

2. 2026 vs 2027 — How Your Energy Shifts
At a global level, 2026 carried Universal Year 1 energy—a year of solo initiative, planting new seeds, and figuring out what you wanted to build next. By contrast, 2027 is a Universal Master Year 11/2, which shifts the collective reward toward intuition, emotional intelligence, strategic partnerships, and steady compounding. On your personal timeline, you move from Personal Year ${report.personalYear2026} in 2026 into Personal Year ${report.personalYear2027} in 2027. ${insight.shiftNote} Expect 2027 to feel less about forcing outcomes through sheer willpower and more about aligning with the right people, timing, and daily systems.

3. Career, Finance & Wealth Outlook for 2027
${insight.career} With Jupiter influencing House ${jup?.house ?? 1} and your Personal Year ${report.personalYear2027} cycle active, the first half of 2027 favors sharpening your core skills, organizing your finances, and building credibility. From mid-year onward, tangible openings—such as a role upgrade, stronger client flow, or a smarter long-term investment—gain momentum. Your peak lucky months for career launches, salary negotiations, and major financial commitments are ${bestM}. Conversely, treat ${cautionM} as mindful months: double-check contracts, avoid impulsive spending, and keep a clear cash buffer.

4. Love, Family & Relationships
${insight.love} Venus in House ${ven?.house ?? 1} highlights that authenticity and calm communication matter far more than grand gestures in 2027. If you are in a relationship, shared routines, honest financial planning, and intentional quality time will deepen trust. If you are single, 2027 favors meaningful connections formed through shared values, travel, or trusted social circles rather than rushed infatuation.

5. Health, Vitality & Inner Mindset
${insight.health} ${insight.spiritual} Mars in House ${mar?.house ?? 1} gives you strong drive, so the main watch-out in 2027 is burnout from over-scheduling. Protect your sleep window, hydrate well, and anchor your mornings with 15–20 minutes of movement or quiet reflection. Carry this power mantra through the year: "${insight.mantra}"

6. Numerology, Power Colors & Quarter-by-Quarter 2027 Plan
Your core numerology blueprint combines Birth Number (Mulank) ${report.lifePath}, Destiny Number (Bhagyank) ${report.destinyNumber}, and Name Vibration ${report.nameNumber}. In 2027, your lucky numbers are ${report.luckyNumbers.join(', ')}, your best day of the week is ${luckyDay}, and your aligned gemstone/element is ${insight.gem}. Wear or incorporate ${color1.name.en} (${color1.meaning.en}) and ${color2.name.en} (${color2.meaning.en}) during important meetings and milestones.
• Q1 (Jan – Mar 2027): ${insight.quarters[0]}
• Q2 (Apr – Jun 2027): ${insight.quarters[1]}
• Q3 (Jul – Sep 2027): ${insight.quarters[2]}
• Q4 (Oct – Dec 2027): ${insight.quarters[3]}`;
}
