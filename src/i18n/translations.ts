export type Language = 'en' | 'hi' | 'ta' | 'te';

export const LANGUAGE_OPTIONS: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
];

export interface TranslationDict {
  appTitle: string;
  appTagline: string;
  stepLogin: string;
  stepDetails: string;
  stepReport: string;
  loginBadge: string;
  loginTitle: string;
  loginSubtitle: string;
  chooseLanguage: string;
  loginInputLabel: string;
  loginInputPlaceholder: string;
  loginBtn: string;
  guestBtn: string;
  logout: string;
  editDetails: string;
  detailsTitle: string;
  detailsSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  dobLabel: string;
  tobLabel: string;
  tobUnknown: string;
  placeLabel: string;
  placePlaceholder: string;
  popularCities: string;
  generateBtn: string;
  tabOverview: string;
  tabChart: string;
  tabCompare: string;
  tabNumerology: string;
  tabPlanner: string;
  sunSign: string;
  moonSign: string;
  ascendant: string;
  nakshatra: string;
  overall2027: string;
  yearTheme: string;
  powerMantra: string;
  careerFinance: string;
  loveRelations: string;
  healthEnergy: string;
  spiritualGrowth: string;
  bestMonths: string;
  cautionMonths: string;
  birthChartTitle: string;
  birthChartSub: string;
  northIndianChart: string;
  westernWheel: string;
  planetCol: string;
  signCol: string;
  houseCol: string;
  degreeCol: string;
  compareTitle: string;
  compareSub: string;
  year2026: string;
  year2027: string;
  universalShiftTitle: string;
  universalShiftDesc: string;
  personalYearShift: string;
  numerologyTitle: string;
  lifePath: string;
  destinyNum: string;
  nameNum: string;
  personalYear2027: string;
  luckyColors2027: string;
  luckyNumbers: string;
  luckyDay: string;
  powerGem: string;
  plannerTitle: string;
  plannerSub: string;
  shareInstaBtn: string;
  shareModalTitle: string;
  downloadPng: string;
  copyCaption: string;
  copiedMsg: string;
  close: string;
  careerLabel: string;
  wealthLabel: string;
  loveLabel: string;
  healthLabel: string;
  peaceLabel: string;
  q1Label: string;
  q2Label: string;
  q3Label: string;
  q4Label: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    appTitle: 'Nakshatra 2027',
    appTagline: 'Your Personal 2027 Cosmic Guide',
    stepLogin: '1. Sign In',
    stepDetails: '2. Birth Details',
    stepReport: '3. 2027 Forecast',
    loginBadge: '2027 Astrology & Numerology',
    loginTitle: 'Unlock Your 2027 Destiny',
    loginSubtitle: 'Sign in quickly to generate your Birth Chart, 2026 vs 2027 comparison, lucky colors & 2027 planner.',
    chooseLanguage: 'Select Your Language',
    loginInputLabel: 'Instagram @handle or Email',
    loginInputPlaceholder: '@yourname or you@example.com',
    loginBtn: 'Continue & Check 2027',
    guestBtn: 'Quick Guest Sign-In',
    logout: 'Sign Out',
    editDetails: 'Edit Birth Info',
    detailsTitle: 'Enter Your Birth Details',
    detailsSubtitle: 'Used to calculate your Lagna, Moon Sign (Rashi), Nakshatra & 2027 planetary transits.',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g. Aarav Sharma',
    dobLabel: 'Date of Birth',
    tobLabel: 'Time of Birth',
    tobUnknown: "I don't know exact birth time (use 12:00 PM)",
    placeLabel: 'Place of Birth',
    placePlaceholder: 'City, Country (e.g. Mumbai, India)',
    popularCities: 'Quick Select City:',
    generateBtn: 'Generate Birth Chart & 2027 Report',
    tabOverview: '2027 Overview',
    tabChart: 'Birth Chart',
    tabCompare: '2026 vs 2027',
    tabNumerology: 'Numerology & Colors',
    tabPlanner: '2027 Planner',
    sunSign: 'Sun Sign',
    moonSign: 'Moon / Rashi',
    ascendant: 'Ascendant / Lagna',
    nakshatra: 'Nakshatra',
    overall2027: '2027 Cosmic Score',
    yearTheme: '2027 Theme',
    powerMantra: '2027 Power Mantra',
    careerFinance: 'Career & Finance',
    loveRelations: 'Love & Relationships',
    healthEnergy: 'Health & Vitality',
    spiritualGrowth: 'Mindset & Growth',
    bestMonths: 'Peak Lucky Months',
    cautionMonths: 'Mindful Months',
    birthChartTitle: 'Your Vedic & Western Birth Chart',
    birthChartSub: '12-House planetary map calculated from your birth date, time & coordinates.',
    northIndianChart: 'Kundli (North Indian)',
    westernWheel: 'Zodiac Wheel',
    planetCol: 'Planet',
    signCol: 'Sign / Rashi',
    houseCol: 'House',
    degreeCol: 'Degree',
    compareTitle: '2026 vs 2027 Cosmic Comparison',
    compareSub: 'See how your energy, luck & life areas shift from 2026 into 2027.',
    year2026: '2026',
    year2027: '2027',
    universalShiftTitle: 'Universal Year Shift: 1 → 11/2',
    universalShiftDesc: '2026 (Universal Year 1) pushed you to start new chapters & act independently. 2027 (Universal Master Year 11/2) rewards intuition, smart partnerships, emotional balance & steady compounding.',
    personalYearShift: 'Your Personal Year Shift',
    numerologyTitle: '2027 Numerology Blueprint',
    lifePath: 'Birth Number (Mulank)',
    destinyNum: 'Destiny (Bhagyank)',
    nameNum: 'Name Vibration',
    personalYear2027: '2027 Personal Year',
    luckyColors2027: '2027 Power Colors (Wear & Use)',
    luckyNumbers: 'Lucky Numbers',
    luckyDay: 'Best Day of Week',
    powerGem: 'Aligned Element / Stone',
    plannerTitle: 'Your 2027 Quarter-by-Quarter Roadmap',
    plannerSub: 'Actionable cosmic timing to plan career moves, finances & relationships in 2027.',
    shareInstaBtn: 'Share 2027 Card on Instagram',
    shareModalTitle: 'Instagram Story Card',
    downloadPng: 'Download Story Image (PNG)',
    copyCaption: 'Copy IG Caption & Link',
    copiedMsg: 'Copied!',
    close: 'Close',
    careerLabel: 'Career',
    wealthLabel: 'Wealth',
    loveLabel: 'Love',
    healthLabel: 'Health',
    peaceLabel: 'Inner Peace',
    q1Label: 'Q1 • Jan – Mar 2027',
    q2Label: 'Q2 • Apr – Jun 2027',
    q3Label: 'Q3 • Jul – Sep 2027',
    q4Label: 'Q4 • Oct – Dec 2027',
  },
  hi: {
    appTitle: 'नक्षत्र 2027',
    appTagline: 'आपका व्यक्तिगत 2027 ज्योतिष मार्गदर्शक',
    stepLogin: '1. लॉगिन',
    stepDetails: '2. जन्म विवरण',
    stepReport: '3. 2027 भविष्यफल',
    loginBadge: '2027 ज्योतिष और अंकशास्त्र',
    loginTitle: 'अपना 2027 भाग्य जानें',
    loginSubtitle: 'अपनी कुंडली, 2026 बनाम 2027 तुलना, शुभ रंग और 2027 प्लानर पाने के लिए लॉगिन करें।',
    chooseLanguage: 'अपनी भाषा चुनें',
    loginInputLabel: 'Instagram @हैंडल या ईमेल',
    loginInputPlaceholder: '@yourname या you@example.com',
    loginBtn: 'आगे बढ़ें और 2027 देखें',
    guestBtn: 'गेस्ट के रूप में जारी रखें',
    logout: 'लॉग आउट',
    editDetails: 'विवरण बदलें',
    detailsTitle: 'अपना जन्म विवरण दर्ज करें',
    detailsSubtitle: 'आपकी लग्न, चंद्र राशि, नक्षत्र और 2027 ग्रह गोचर की गणना के लिए।',
    nameLabel: 'पूरा नाम',
    namePlaceholder: 'जैसे: आरव शर्मा',
    dobLabel: 'जन्म तिथि',
    tobLabel: 'जन्म समय',
    tobUnknown: 'सटीक जन्म समय पता नहीं है (दोपहर 12:00 मानें)',
    placeLabel: 'जन्म स्थान',
    placePlaceholder: 'शहर, देश (जैसे: मुंबई, भारत)',
    popularCities: 'प्रमुख शहर चुनें:',
    generateBtn: 'कुंडली और 2027 रिपोर्ट बनाएं',
    tabOverview: '2027 सारांश',
    tabChart: 'जन्म कुंडली',
    tabCompare: '2026 बनाम 2027',
    tabNumerology: 'अंकशास्त्र व रंग',
    tabPlanner: '2027 प्लानर',
    sunSign: 'सूर्य राशि',
    moonSign: 'चंद्र राशि',
    ascendant: 'लग्न',
    nakshatra: 'नक्षत्र',
    overall2027: '2027 कॉस्मिक स्कोर',
    yearTheme: '2027 का मुख्य विषय',
    powerMantra: '2027 पावर मंत्र',
    careerFinance: 'करियर और वित्त',
    loveRelations: 'प्रेम और रिश्ते',
    healthEnergy: 'स्वास्थ्य और ऊर्जा',
    spiritualGrowth: 'मानसिक शांति और विकास',
    bestMonths: 'सबसे शुभ महीने',
    cautionMonths: 'सावधानी के महीने',
    birthChartTitle: 'आपकी जन्म कुंडली (12 भाव)',
    birthChartSub: 'आपकी जन्म तिथि, समय और स्थान के आधार पर ग्रहों की स्थिति।',
    northIndianChart: 'उत्तर भारतीय कुंडली',
    westernWheel: 'राशि चक्र',
    planetCol: 'ग्रह',
    signCol: 'राशि',
    houseCol: 'भाव',
    degreeCol: 'अंश',
    compareTitle: '2026 बनाम 2027 तुलना',
    compareSub: 'देखें कि 2026 से 2027 में आपकी ऊर्जा और जीवन के क्षेत्र कैसे बदलते हैं।',
    year2026: '2026',
    year2027: '2027',
    universalShiftTitle: 'सार्वभौमिक वर्ष बदलाव: 1 → 11/2',
    universalShiftDesc: '2026 (अंक 1) नई शुरुआत का वर्ष था। 2027 (मास्टर अंक 11/2) अंतर्ज्ञान, साझेदारी, संतुलन और स्थिर प्रगति को पुरस्कृत करेगा।',
    personalYearShift: 'आपका व्यक्तिगत वर्ष बदलाव',
    numerologyTitle: '2027 अंकशास्त्र ब्लूप्रिंट',
    lifePath: 'मूलांक',
    destinyNum: 'भाग्यांक',
    nameNum: 'नामांक',
    personalYear2027: '2027 व्यक्तिगत वर्ष',
    luckyColors2027: '2027 के शुभ रंग',
    luckyNumbers: 'शुभ अंक',
    luckyDay: 'शुभ दिन',
    powerGem: 'अनुकूल रत्न / तत्व',
    plannerTitle: '2027 त्रैमासिक योजना (Q1–Q4)',
    plannerSub: '2027 में करियर, धन और रिश्तों की योजना बनाने के लिए सही समय।',
    shareInstaBtn: 'Instagram पर 2027 कार्ड शेयर करें',
    shareModalTitle: 'Instagram स्टोरी कार्ड',
    downloadPng: 'स्टोरी इमेज डाउनलोड करें (PNG)',
    copyCaption: 'कैप्शन और लिंक कॉपी करें',
    copiedMsg: 'कॉपी हो गया!',
    close: 'बंद करें',
    careerLabel: 'करियर',
    wealthLabel: 'धन',
    loveLabel: 'प्रेम',
    healthLabel: 'स्वास्थ्य',
    peaceLabel: 'शांति',
    q1Label: 'Q1 • जनवरी – मार्च 2027',
    q2Label: 'Q2 • अप्रैल – जून 2027',
    q3Label: 'Q3 • जुलाई – सितंबर 2027',
    q4Label: 'Q4 • अक्टूबर – दिसंबर 2027',
  },
  ta: {
    appTitle: 'நட்சத்திரம் 2027',
    appTagline: 'உங்கள் தனிப்பட்ட 2027 ஜோதிட வழிகாட்டி',
    stepLogin: '1. உள்நுழைக',
    stepDetails: '2. பிறப்பு விவரம்',
    stepReport: '3. 2027 பலன்கள்',
    loginBadge: '2027 ஜோதிடம் & எண் கணிதம்',
    loginTitle: 'உங்கள் 2027 எதிர்காலத்தை அறியுங்கள்',
    loginSubtitle: 'உங்கள் ஜாதகம், 2026 vs 2027 ஒப்பீடு, அதிர்ஷ்ட நிறங்கள் மற்றும் 2027 திட்டத்தை பெற உள்நுழையுங்கள்.',
    chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    loginInputLabel: 'Instagram @பெயர் அல்லது மின்னஞ்சல்',
    loginInputPlaceholder: '@yourname அல்லது you@example.com',
    loginBtn: 'தொடர்ந்து 2027 பலன்களைப் பார்க்கவும்',
    guestBtn: 'விருந்தினராகத் தொடரவும்',
    logout: 'வெளியேறு',
    editDetails: 'விவரங்களை மாற்று',
    detailsTitle: 'உங்கள் பிறப்பு விவரங்களை உள்ளிடவும்',
    detailsSubtitle: 'உங்கள் லக்னம், ராசி, நட்சத்திரம் மற்றும் 2027 கிரக நிலைகளைக் கணக்கிட.',
    nameLabel: 'முழு பெயர்',
    namePlaceholder: 'உதா: கார்த்திக் ராஜன்',
    dobLabel: 'பிறந்த தேதி',
    tobLabel: 'பிறந்த நேரம்',
    tobUnknown: 'சரியான நேரம் தெரியாது (மதியம் 12:00 எனக் கொள்ளவும்)',
    placeLabel: 'பிறந்த இடம்',
    placePlaceholder: 'நகரம், நாடு (உதா: சென்னை, இந்தியா)',
    popularCities: 'விரைவு நகரத் தேர்வு:',
    generateBtn: 'ஜாதகம் & 2027 பலன்களை உருவாக்கு',
    tabOverview: '2027 சுருக்கம்',
    tabChart: 'ஜாதகக் கட்டம்',
    tabCompare: '2026 vs 2027',
    tabNumerology: 'எண் கணிதம் & நிறம்',
    tabPlanner: '2027 திட்டம்',
    sunSign: 'சூரிய ராசி',
    moonSign: 'சந்திர ராசி',
    ascendant: 'லக்னம்',
    nakshatra: 'நட்சத்திரம்',
    overall2027: '2027 அதிர்ஷ்ட மதிப்பெண்',
    yearTheme: '2027 முக்கிய கரு',
    powerMantra: '2027 சக்தி மந்திரம்',
    careerFinance: 'தொழில் & நிதி',
    loveRelations: 'காதல் & உறவுகள்',
    healthEnergy: 'ஆரோக்கியம் & ஆற்றல்',
    spiritualGrowth: 'மன வளர்ச்சி',
    bestMonths: 'மிகச் சிறந்த மாதங்கள்',
    cautionMonths: 'கவனமாக இருக்க வேண்டிய மாதங்கள்',
    birthChartTitle: 'உங்கள் பிறப்பு ஜாதகம்',
    birthChartSub: 'உங்கள் பிறந்த தேதி, நேரம் மற்றும் இடத்தின் அடிப்படையில் 12 வீடுகள்.',
    northIndianChart: 'ஜாதகக் கட்டம்',
    westernWheel: 'ராசி சக்கரம்',
    planetCol: 'கிரகம்',
    signCol: 'ராசி',
    houseCol: 'வீடு',
    degreeCol: 'பாகை',
    compareTitle: '2026 vs 2027 ஒப்பீடு',
    compareSub: '2026-லிருந்து 2027-ல் உங்கள் வாழ்க்கை எவ்வாறு மாறுகிறது என்பதைக் காண்க.',
    year2026: '2026',
    year2027: '2027',
    universalShiftTitle: 'உலகளாவிய ஆண்டு மாற்றம்: 1 → 11/2',
    universalShiftDesc: '2026 (எண் 1) புதிய தொடக்கங்களுக்கான ஆண்டாக இருந்தது. 2027 (எண் 11/2) உள்ளுணர்வு, கூட்டாண்மை மற்றும் அமைதியான வளர்ச்சியைத் தரும்.',
    personalYearShift: 'உங்கள் தனிப்பட்ட ஆண்டு மாற்றம்',
    numerologyTitle: '2027 எண் கணித அமைப்பு',
    lifePath: 'பிறப்பு எண்',
    destinyNum: 'விதி எண்',
    nameNum: 'பெயர் எண்',
    personalYear2027: '2027 தனிப்பட்ட ஆண்டு',
    luckyColors2027: '2027 அதிர்ஷ்ட நிறங்கள்',
    luckyNumbers: 'அதிர்ஷ்ட எண்கள்',
    luckyDay: 'அதிர்ஷ்ட நாள்',
    powerGem: 'சிறந்த கல் / தத்துவம்',
    plannerTitle: '2027 காலாண்டு திட்டம் (Q1–Q4)',
    plannerSub: '2027-ல் தொழில், பணம் மற்றும் உறவுகளைத் திட்டமிட வழிகாட்டி.',
    shareInstaBtn: 'Instagram-ல் பகிரவும்',
    shareModalTitle: 'Instagram ஸ்டோரி கார்டு',
    downloadPng: 'படத்தை பதிவிறக்கவும் (PNG)',
    copyCaption: 'வாசகத்தை நகலெடுக்கவும்',
    copiedMsg: 'நகலெடுக்கப்பட்டது!',
    close: 'மூடு',
    careerLabel: 'தொழில்',
    wealthLabel: 'செல்வம்',
    loveLabel: 'காதல்',
    healthLabel: 'ஆரோக்கியம்',
    peaceLabel: 'அமைதி',
    q1Label: 'Q1 • ஜன – மார் 2027',
    q2Label: 'Q2 • ஏப் – ஜூன் 2027',
    q3Label: 'Q3 • ஜூலை – செப் 2027',
    q4Label: 'Q4 • அக் – டிச 2027',
  },
  te: {
    appTitle: 'నక్షత్ర 2027',
    appTagline: 'మీ వ్యక్తిగత 2027 జ్యోతిష్య మార్గదర్శి',
    stepLogin: '1. లాగిన్',
    stepDetails: '2. జనన వివరాలు',
    stepReport: '3. 2027 ఫలితాలు',
    loginBadge: '2027 జ్యోతిష్యం & సంఖ్యాశాస్త్రం',
    loginTitle: 'మీ 2027 భవిష్యత్తును తెలుసుకోండి',
    loginSubtitle: 'మీ జన్మ కుండలి, 2026 vs 2027 పోలిక, అదృష్ట రంగులు మరియు 2027 ప్లానర్ కోసం లాగిన్ అవ్వండి.',
    chooseLanguage: 'మీ భాషను ఎంచుకోండి',
    loginInputLabel: 'Instagram @హ్యాండిల్ లేదా ఇమెయిల్',
    loginInputPlaceholder: '@yourname లేదా you@example.com',
    loginBtn: 'కొనసాగండి & 2027 చూడండి',
    guestBtn: 'గెస్ట్‌గా కొనసాగండి',
    logout: 'లాగ్ అవుట్',
    editDetails: 'వివరాలు మార్చండి',
    detailsTitle: 'మీ జనన వివరాలను నమోదు చేయండి',
    detailsSubtitle: 'మీ లగ్నం, చంద్ర రాశి, నక్షత్రం మరియు 2027 గ్రహ సంచారం లెక్కించడానికి.',
    nameLabel: 'పూర్తి పేరు',
    namePlaceholder: 'ఉదా: అర్జున్ రెడ్డి',
    dobLabel: 'పుట్టిన తేదీ',
    tobLabel: 'పుట్టిన సమయం',
    tobUnknown: 'ఖచ్చితమైన సమయం తెలియదు (మధ్యాహ్నం 12:00 గా తీసుకోండి)',
    placeLabel: 'పుట్టిన ప్రదేశం',
    placePlaceholder: 'నగరం, దేశం (ఉదా: హైదరాబాద్, ఇండియా)',
    popularCities: 'ప్రముఖ నగరాలు:',
    generateBtn: 'కుండలి & 2027 నివేదికను పొందండి',
    tabOverview: '2027 సారాంశం',
    tabChart: 'జన్మ కుండలి',
    tabCompare: '2026 vs 2027',
    tabNumerology: 'సంఖ్యాశాస్త్రం & రంగు',
    tabPlanner: '2027 ప్లానర్',
    sunSign: 'సూర్య రాశి',
    moonSign: 'చంద్ర రాశి',
    ascendant: 'లగ్నం',
    nakshatra: 'నక్షత్రం',
    overall2027: '2027 కాస్మిక్ స్కోర్',
    yearTheme: '2027 ప్రధాన థీమ్',
    powerMantra: '2027 శక్తి మంత్రం',
    careerFinance: 'కెరీర్ & ఆర్థికం',
    loveRelations: 'ప్రేమ & సంబంధాలు',
    healthEnergy: 'ఆరోగ్యం & శక్తి',
    spiritualGrowth: 'మానసిక ఎదుగుదల',
    bestMonths: 'అత్యుత్తమ నెలలు',
    cautionMonths: 'జాగ్రత్త వహించాల్సిన నెలలు',
    birthChartTitle: 'మీ జన్మ కుండలి (12 భావాలు)',
    birthChartSub: 'మీ జనన తేదీ, సమయం మరియు స్థలం ఆధారంగా గ్రహ స్థానాలు.',
    northIndianChart: 'కుండలి చార్ట్',
    westernWheel: 'రాశి చక్రం',
    planetCol: 'గ్రహం',
    signCol: 'రాశి',
    houseCol: 'భావం',
    degreeCol: 'డిగ్రీ',
    compareTitle: '2026 vs 2027 పోలిక',
    compareSub: '2026 నుండి 2027 వరకు మీ జీవితంలోని మార్పులను చూడండి.',
    year2026: '2026',
    year2027: '2027',
    universalShiftTitle: 'విశ్వవ్యాప్త సంవత్సర మార్పు: 1 → 11/2',
    universalShiftDesc: '2026 (సంఖ్య 1) కొత్త ప్రారంభాల సంవత్సరం. 2027 (మాస్టర్ సంఖ్య 11/2) అంతర్దృష్టి, భాగస్వామ్యం మరియు సమతుల్యతను ఇస్తుంది.',
    personalYearShift: 'మీ వ్యక్తిగత సంవత్సర మార్పు',
    numerologyTitle: '2027 సంఖ్యాశాస్త్రం',
    lifePath: 'జన్మ సంఖ్య',
    destinyNum: 'భాగ్య సంఖ్య',
    nameNum: 'నామ సంఖ్య',
    personalYear2027: '2027 వ్యక్తిగత సంవత్సరం',
    luckyColors2027: '2027 అదృష్ట రంగులు',
    luckyNumbers: 'అదృష్ట సంఖ్యలు',
    luckyDay: 'శుభ దినం',
    powerGem: 'శక్తివంతమైన రత్నం / తత్వం',
    plannerTitle: '2027 త్రైమాసిక ప్రణాళిక (Q1–Q4)',
    plannerSub: '2027 లో కెరీర్, ఆర్థిక మరియు వ్యక్తిగత నిర్ణయాలకు మార్గదర్శి.',
    shareInstaBtn: 'Instagram లో షేర్ చేయండి',
    shareModalTitle: 'Instagram స్టోరీ కార్డ్',
    downloadPng: 'ఇమేజ్ డౌన్‌లోడ్ చేయండి (PNG)',
    copyCaption: 'క్యాప్షన్ కాపీ చేయండి',
    copiedMsg: 'కాపీ చేయబడింది!',
    close: 'మూసివేయి',
    careerLabel: 'కెరీర్',
    wealthLabel: 'సంపద',
    loveLabel: 'ప్రేమ',
    healthLabel: 'ఆరోగ్యం',
    peaceLabel: 'శాంతి',
    q1Label: 'Q1 • జన – మార్చి 2027',
    q2Label: 'Q2 • ఏప్రి – జూన్ 2027',
    q3Label: 'Q3 • జులై – సెప్టెం 2027',
    q4Label: 'Q4 • అక్టో – డిసెం 2027',
  },
};
