import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';

const I18nContext = createContext();

const messages = {
  en: {
    home: 'Home', courses: 'Courses', scholarships: 'Scholarships', roadmap: 'Roadmap', skillGap: 'Skill Gap', ai: 'AI Assistant',
    login: 'Login', register: 'Register', profile: 'Profile', logout: 'Logout', language: 'Language',
    scholarshipsTitle: 'Scholarships', state: 'State', category: 'Category', income: 'Family income (₹)', reset: 'Reset', apply: 'Apply', deadline: 'Deadline',
    roadmapTitle: 'Career Roadmap', selectedCourse: 'Selected Course', entranceExams: 'Entrance Exams', coreSkills: 'Core Skills', outcomes: 'Career Outcomes',
    practiceExams: 'Practice Exams', startMockTest: 'Start Mock Test', skillPlan: 'Skill Plan', generatePlan: 'Generate Plan', exploreScholarships: 'Explore Scholarships',
    exportPdf: 'Export PDF', pickStream: 'Pick your stream', autoWeeklyPlan: 'Auto-generate weekly plan', stream: 'Stream',
    streams_pcm: 'PCM', streams_pcb: 'PCB', streams_commerce: 'Commerce', streams_arts: 'Arts', save: 'Save', cancel: 'Cancel',
    skillGapTitle: 'Skill Gap Analyzer', targetRole: 'Target Role', yourSkills: 'Your Current Skills (comma separated)', analyzeGap: 'Analyze Skill Gap',
    youAreAllSet: "You're all set! Keep practicing and applying.", resources: 'Suggested resources',
    aiTitle: 'AI Assistant (Demo)', typeQuestion: 'Type your question...', send: 'Send', quickPrompts: 'Quick prompts', copy: 'Copy', copied: 'Copied!',
    sortByDeadline: 'Sort by deadline', calendarView: 'Calendar view', listView: 'List view'
  },
  hi: {
    home: 'होम', courses: 'पाठ्यक्रम', scholarships: 'वृत्तियां', roadmap: 'रोडमैप', skillGap: 'कौशल अंतर', ai: 'एआई सहायक',
    login: 'लॉगिन', register: 'रजिस्टर', profile: 'प्रोफ़ाइल', logout: 'लॉगआउट', language: 'भाषा',
    scholarshipsTitle: 'वृत्तियां', state: 'राज्य', category: 'श्रेणी', income: 'परिवार आय (₹)', reset: 'रीसेट', apply: 'आवेदन', deadline: 'अंतिम तिथि',
    roadmapTitle: 'कैरियर रोडमैप', selectedCourse: 'चयनित पाठ्यक्रम', entranceExams: 'प्रवेश परीक्षा', coreSkills: 'मुख्य कौशल', outcomes: 'कैरियर परिणाम',
    practiceExams: 'मॉक परीक्षा', startMockTest: 'मॉक टेस्ट शुरू करें', skillPlan: 'कौशल योजना', generatePlan: 'योजना बनाएँ', exploreScholarships: 'वृत्तियां देखें',
    exportPdf: 'पीडीएफ निर्यात', pickStream: 'अपनी धारा चुनें', autoWeeklyPlan: 'साप्ताहिक योजना स्वतः बनाएं', stream: 'धारा',
    streams_pcm: 'पीसीएम', streams_pcb: 'पीसीबी', streams_commerce: 'कॉमर्स', streams_arts: 'आर्ट्स', save: 'सेव', cancel: 'रद्द करें',
    skillGapTitle: 'कौशल अंतर विश्लेषक', targetRole: 'लक्षित भूमिका', yourSkills: 'आपके कौशल (कॉमा से अलग)', analyzeGap: 'कौशल अंतर विश्लेषण',
    youAreAllSet: 'आप तैयार हैं! अभ्यास जारी रखें।', resources: 'सुझाए गए संसाधन',
    aiTitle: 'एआई सहायक (डेमो)', typeQuestion: 'अपना प्रश्न लिखें...', send: 'भेजें', quickPrompts: 'त्वरित सुझाव', copy: 'कॉपी', copied: 'कॉपी किया गया!',
    sortByDeadline: 'अंतिम तिथि के अनुसार', calendarView: 'कैलेंडर दृश्य', listView: 'सूची दृश्य'
  },
  gu: {
    home: 'ઘર', courses: 'કોર્સ', scholarships: 'સ્કોલરશિપ', roadmap: 'રોડમેપ', skillGap: 'કૌશલ ગેપ', ai: 'એઆઇ સહાયક',
    login: 'લોગિન', register: 'રજિસ્ટર', profile: 'પ્રોફાઇલ', logout: 'લોગઆઉટ', language: 'ભાષા',
    scholarshipsTitle: 'સ્કોલરશિપ', state: 'રાજ્ય', category: 'વર્ગ', income: 'કુટુંબ આવક (₹)', reset: 'રીસેટ', apply: 'અરજી', deadline: 'અંતિમ તારીખ',
    roadmapTitle: 'કારકિર્દી રોડમેપ', selectedCourse: 'પસંદ કરેલો કોર્સ', entranceExams: 'પ્રવેશ પરીક્ષાઓ', coreSkills: 'મૂળ કુશળતાઓ', outcomes: 'કેરિયર પરિણામો',
    practiceExams: 'મોક પરીક્ષણ', startMockTest: 'મોક ટેસ્ટ શરૂ કરો', skillPlan: 'કુશળતા યોજના', generatePlan: 'યોજન બનાવો', exploreScholarships: 'સ્કોલરશિપ જુઓ',
    exportPdf: 'PDF નિકાસ', pickStream: 'સ્ટ્રીમ પસંદ કરો', autoWeeklyPlan: 'સાપ્તાહિક યોજના બનાવો', stream: 'સ્ટ્રીમ',
    streams_pcm: 'PCM', streams_pcb: 'PCB', streams_commerce: 'કોમર્સ', streams_arts: 'આર્ટ્સ', save: 'સેવ', cancel: 'રદ કરો',
    skillGapTitle: 'કૌશલ ગેપ વિશ્લેષક', targetRole: 'લક્ષિત ભૂમિકા', yourSkills: 'તમારા કુશળતા (કોમા દ્વારા)', analyzeGap: 'ગેપ વિશ્લેષણ',
    youAreAllSet: 'તમે તૈયાર છો! અભ્યાસ ચાલુ રાખો.', resources: 'સૂચવાયેલા સ્ત્રોત',
    aiTitle: 'એઆઇ સહાયક (ડેમો)', typeQuestion: 'તમારો પ્રશ્ન લખો...', send: 'મોકલો', quickPrompts: 'ઝડપી સૂચનો', copy: 'કૉપિ', copied: 'કૉપિ થયું!',
    sortByDeadline: 'અંતિમ તારીખ પ્રમાણે', calendarView: 'કેલેન્ડર દૃશ્ય', listView: 'યાદી દૃશ્ય'
  }
  // Other languages fall back to English for new keys
};

const availableLanguages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'mr', label: 'मराठी' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' }
];

export const I18nProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem('lang') || 'en');

  useEffect(() => {
    localStorage.setItem('lang', language);
  }, [language]);

  const t = useMemo(() => (key) => messages[language]?.[key] || messages.en[key] || key, [language]);

  const value = useMemo(() => ({ language, setLanguage, t, languages: availableLanguages }), [language, setLanguage, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
