import { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const TRANSLATIONS = {
  English: {
    // Nav
    schemes: 'Schemes',
    fundTracker: 'Fund Tracker',
    profile: 'Profile',
    aiLive: 'AI Live',
    appTitle: 'Collective Cortex',
    appSubtitle: 'AI-Powered Governance & Transparency',

    // Profile page
    fullName: 'Full Name',
    phone: 'Phone Number',
    email: 'Email',
    state: 'State',
    district: 'District',
    aadhaar: 'Aadhaar Number',
    language: 'Language Preference',
    theme: 'Theme',
    myApps: 'My Applications',
    notifications: 'Notifications',
    editProfile: 'Edit Profile',
    saveChanges: 'Save Changes',
    light: 'Light',
    dark: 'Dark',
    citizen: 'Citizen',
    underReview: 'Under Review',
    approved: 'Approved ✅',

    // Schemes page
    govtSchemes: 'Government Schemes',
    schemesSubtitle: 'Find and apply for central & state schemes with AI guidance',
    searchSchemes: 'Search schemes by name or category...',
    activeSchemes: 'Active Schemes',
    applicationsOpen: 'Applications Open',
    aiGuidedSteps: 'AI Guided Steps',
    knowMore: 'Know More',
    noSchemesFound: 'No schemes found',
    tryDifferentKeywords: 'Try different keywords',

    // Fund Tracker
    fundTransparency: 'Fund Transparency',
    fundSubtitle: 'AI-powered government fund tracking & verification',
    dashboard: 'Dashboard',
    projects: 'Projects',
    fundTracking: 'Fund Tracking',
    bills: 'Bills',
    aiAlerts: 'AI Alerts',
    progress: 'Progress',
    community: 'Community',
    analytics: 'Analytics',

    // Chatbot
    chatbotGreeting: "Hello! I'm your AI Civic Assistant. I can help you with scheme eligibility, document requirements, or application tracking. What do you need help with?",
    askAnything: 'Ask anything...',
    checkStatus: 'Check my application status',
    requiredDocs: 'Required documents for PMAY',
    cortexAssistant: 'Cortex Assistant',
    online: 'Online',
    geminiThinking: 'Gemini is thinking',
    askAI: 'Ask AI anything...',
  },

  Kannada: {
    // Nav
    schemes: 'ಯೋಜನೆಗಳು',
    fundTracker: 'ನಿಧಿ ಟ್ರ್ಯಾಕರ್',
    profile: 'ಪ್ರೊಫೈಲ್',
    aiLive: 'ಎಐ ಲೈವ್',
    appTitle: 'ಕಲೆಕ್ಟಿವ್ ಕಾರ್ಟೆಕ್ಸ್',
    appSubtitle: 'ಎಐ ಆಡಳಿತ ಮತ್ತು ಪಾರದರ್ಶಕತೆ',

    // Profile page
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    email: 'ಇಮೇಲ್',
    state: 'ರಾಜ್ಯ',
    district: 'ಜಿಲ್ಲೆ',
    aadhaar: 'ಆಧಾರ್ ಸಂಖ್ಯೆ',
    language: 'ಭಾಷೆ ಆದ್ಯತೆ',
    theme: 'ಥೀಮ್',
    myApps: 'ನನ್ನ ಅರ್ಜಿಗಳು',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು',
    editProfile: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    light: 'ಬೆಳಕು',
    dark: 'ಕತ್ತಲೆ',
    citizen: 'ನಾಗರಿಕ',
    underReview: 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
    approved: 'ಅನುಮೋದಿಸಲಾಗಿದೆ ✅',

    // Schemes page
    govtSchemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
    schemesSubtitle: 'ಎಐ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    searchSchemes: 'ಯೋಜನೆಗಳನ್ನು ಹೆಸರು ಅಥವಾ ವರ್ಗದಿಂದ ಹುಡುಕಿ...',
    activeSchemes: 'ಸಕ್ರಿಯ ಯೋಜನೆಗಳು',
    applicationsOpen: 'ತೆರೆದ ಅರ್ಜಿಗಳು',
    aiGuidedSteps: 'ಎಐ ಮಾರ್ಗದರ್ಶಿ ಹಂತಗಳು',
    knowMore: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
    noSchemesFound: 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    tryDifferentKeywords: 'ವಿಭಿನ್ನ ಪದಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ',

    // Fund Tracker
    fundTransparency: 'ನಿಧಿ ಪಾರದರ್ಶಕತೆ',
    fundSubtitle: 'ಎಐ ಆಧಾರಿತ ಸರ್ಕಾರಿ ನಿಧಿ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ಪರಿಶೀಲನೆ',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    projects: 'ಯೋಜನೆಗಳು',
    fundTracking: 'ನಿಧಿ ಟ್ರ್ಯಾಕಿಂಗ್',
    bills: 'ಬಿಲ್‌ಗಳು',
    aiAlerts: 'ಎಐ ಎಚ್ಚರಿಕೆಗಳು',
    progress: 'ಪ್ರಗತಿ',
    community: 'ಸಮುದಾಯ',
    analytics: 'ವಿಶ್ಲೇಷಣೆ',

    // Chatbot
    chatbotGreeting: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಎಐ ನಾಗರಿಕ ಸಹಾಯಕ. ಯೋಜನೆ ಅರ್ಹತೆ, ದಾಖಲೆ ಅವಶ್ಯಕತೆಗಳು ಅಥವಾ ಅರ್ಜಿ ಟ್ರ್ಯಾಕಿಂಗ್‌ನಲ್ಲಿ ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.',
    askAnything: 'ಏನಾದರೂ ಕೇಳಿ...',
    checkStatus: 'ನನ್ನ ಅರ್ಜಿಯ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ',
    requiredDocs: 'PMAY ಗೆ ಅಗತ್ಯ ದಾಖಲೆಗಳು',
    cortexAssistant: 'ಕಾರ್ಟೆಕ್ಸ್ ಸಹಾಯಕ',
    online: 'ಆನ್‌ಲೈನ್',
    geminiThinking: 'ಜೆಮಿನಿ ಯೋಚಿಸುತ್ತಿದೆ',
    askAI: 'ಎಐಗೆ ಏನಾದರೂ ಕೇಳಿ...',
  },

  Hindi: {
    // Nav
    schemes: 'योजनाएं',
    fundTracker: 'फंड ट्रैकर',
    profile: 'प्रोफ़ाइल',
    aiLive: 'एआई लाइव',
    appTitle: 'कलेक्टिव कॉर्टेक्स',
    appSubtitle: 'एआई-संचालित शासन और पारदर्शिता',

    // Profile page
    fullName: 'पूरा नाम',
    phone: 'फ़ोन नंबर',
    email: 'ईमेल',
    state: 'राज्य',
    district: 'ज़िला',
    aadhaar: 'आधार संख्या',
    language: 'भाषा वरीयता',
    theme: 'थीम',
    myApps: 'मेरे आवेदन',
    notifications: 'सूचनाएं',
    editProfile: 'प्रोफ़ाइल संपादित करें',
    saveChanges: 'बदलाव सहेजें',
    light: 'रोशनी',
    dark: 'अंधेरा',
    citizen: 'नागरिक',
    underReview: 'समीक्षाधीन',
    approved: 'स्वीकृत ✅',

    // Schemes page
    govtSchemes: 'सरकारी योजनाएं',
    schemesSubtitle: 'एआई मार्गदर्शन के साथ केंद्रीय और राज्य योजनाओं को खोजें और आवेदन करें',
    searchSchemes: 'योजनाओं को नाम या श्रेणी से खोजें...',
    activeSchemes: 'सक्रिय योजनाएं',
    applicationsOpen: 'खुले आवेदन',
    aiGuidedSteps: 'एआई निर्देशित चरण',
    knowMore: 'और जानें',
    noSchemesFound: 'कोई योजना नहीं मिली',
    tryDifferentKeywords: 'अलग-अलग कीवर्ड आज़माएं',

    // Fund Tracker
    fundTransparency: 'निधि पारदर्शिता',
    fundSubtitle: 'एआई-संचालित सरकारी फंड ट्रैकिंग और सत्यापन',
    dashboard: 'डैशबोर्ड',
    projects: 'परियोजनाएं',
    fundTracking: 'फंड ट्रैकिंग',
    bills: 'बिल',
    aiAlerts: 'एआई अलर्ट',
    progress: 'प्रगति',
    community: 'समुदाय',
    analytics: 'विश्लेषण',

    // Chatbot
    chatbotGreeting: 'नमस्ते! मैं आपका एआई नागरिक सहायक हूं। मैं योजना पात्रता, दस्तावेज़ आवश्यकताओं या आवेदन ट्रैकिंग में आपकी मदद कर सकता हूं।',
    askAnything: 'कुछ भी पूछें...',
    checkStatus: 'मेरे आवेदन की स्थिति जांचें',
    requiredDocs: 'PMAY के लिए आवश्यक दस्तावेज़',
    cortexAssistant: 'कॉर्टेक्स सहायक',
    online: 'ऑनलाइन',
    geminiThinking: 'जेमिनी सोच रहा है',
    askAI: 'एआई से कुछ भी पूछें...',
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('English');

  const t = (key) => {
    return TRANSLATIONS[language]?.[key] ?? TRANSLATIONS['English']?.[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
