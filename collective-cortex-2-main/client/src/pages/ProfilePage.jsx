import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Save, Sun, Moon, Bell, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ProfilePage({ darkMode, setDarkMode }) {
  const { language, setLanguage, t } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Vighnesh Kumar', phone: '+91 98765 43210',
    email: 'vighnesh@example.com', state: 'Karnataka',
    district: 'Bengaluru Urban', aadhaar: 'XXXX-XXXX-1234',
  });

  const card = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const text = darkMode ? 'text-white' : 'text-slate-900';
  const sub = darkMode ? 'text-slate-400' : 'text-slate-500';
  const inp = darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-900';

  const initials = profile.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const APPS = [
    { name: 'PM Awas Yojana', id: 'PMAY2024KA00123', statusKey: 'underReview', color: 'bg-amber-100 text-amber-700' },
    { name: 'PM Vidya Lakshmi', id: 'VL2024KA00456', statusKey: 'approved', color: 'bg-emerald-100 text-emerald-700' },
  ];
  const NOTIFS = [
    language === 'Kannada'
      ? 'ನಿಮ್ಮ PMAY ಅರ್ಜಿ ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ. 30 ದಿನಗಳಲ್ಲಿ ನಿರ್ಧಾರ ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ.'
      : language === 'Hindi'
        ? 'आपका PMAY आवेदन समीक्षाधीन है। 30 दिनों में निर्णय अपेक्षित है।'
        : 'Your PMAY application is under review. Expected decision in 30 days.',
    language === 'Kannada'
      ? 'ವಿದ್ಯಾ ಲಕ್ಷ್ಮಿಗಾಗಿ ದಾಖಲೆ ಪರಿಶೀಲನೆ ಬಾಕಿ — ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
      : language === 'Hindi'
        ? 'विद्या लक्ष्मी के लिए दस्तावेज़ सत्यापन लंबित — आय प्रमाण पत्र अपलोड करें।'
        : 'Document verification pending for Vidya Lakshmi — upload income certificate.',
  ];

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl border p-5 ${card}`}>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center text-white text-2xl font-bold shrink-0">
            {initials}
          </div>
          <div>
            <h2 className={`font-bold text-lg ${text}`}>{profile.fullName}</h2>
            <p className={`text-sm ${sub}`}>{profile.email}</p>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium mt-1 inline-block">{t('citizen')}</span>
          </div>
          <button
            onClick={() => setEditing(e => !e)}
            className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
          >
            {editing ? <><Save size={13} />{t('saveChanges')}</> : <><Edit2 size={13} />{t('editProfile')}</>}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {[
            { key: 'fullName', labelKey: 'fullName' },
            { key: 'phone', labelKey: 'phone' },
            { key: 'email', labelKey: 'email' },
            { key: 'state', labelKey: 'state' },
            { key: 'district', labelKey: 'district' },
            { key: 'aadhaar', labelKey: 'aadhaar' },
          ].map(f => (
            <div key={f.key}>
              <label className={`text-xs font-medium ${sub} block mb-1`}>{t(f.labelKey)}</label>
              {editing && f.key !== 'aadhaar' ? (
                <input
                  value={profile[f.key]}
                  onChange={e => setProfile(p => ({ ...p, [f.key]: e.target.value }))}
                  className={`w-full px-3 py-2 rounded-xl border text-sm outline-none focus:border-indigo-400 transition-colors ${inp}`}
                />
              ) : (
                <p className={`text-sm font-medium ${text} px-3 py-2 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>{profile[f.key]}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={`rounded-2xl border p-4 ${card}`}>
        <h3 className={`font-semibold text-sm mb-3 ${text}`}>{t('language')}</h3>
        <div className="flex gap-2 mb-4">
          {['Kannada', 'English', 'Hindi'].map(l => (
            <button key={l} onClick={() => setLanguage(l)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${language === l ? 'bg-indigo-600 text-white' : darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-600'}`}
            >{l}</button>
          ))}
        </div>

        <h3 className={`font-semibold text-sm mb-3 ${text}`}>{t('theme')}</h3>
        <div className="flex gap-3">
          <button onClick={() => setDarkMode(false)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${!darkMode ? 'bg-amber-500 text-white' : darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-600'}`}
          ><Sun size={15} /> {t('light')}</button>
          <button onClick={() => setDarkMode(true)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}
          ><Moon size={15} /> {t('dark')}</button>
        </div>
      </div>

      <div className={`rounded-2xl border p-4 ${card}`}>
        <h3 className={`font-semibold text-sm mb-3 flex items-center gap-2 ${text}`}>
          <FileText size={15} /> {t('myApps')}
        </h3>
        {APPS.map((app, i) => (
          <div key={i} className={`flex items-center justify-between p-3 rounded-xl mb-2 ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div>
              <p className={`text-sm font-semibold ${text}`}>{app.name}</p>
              <p className={`text-xs ${sub}`}>ID: {app.id}</p>
            </div>
            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${app.color}`}>{t(app.statusKey)}</span>
          </div>
        ))}
      </div>

      <div className={`rounded-2xl border p-4 ${card}`}>
        <h3 className={`font-semibold text-sm mb-3 flex items-center gap-2 ${text}`}>
          <Bell size={15} /> {t('notifications')}
        </h3>
        {NOTIFS.map((n, i) => (
          <div key={i} className={`flex gap-3 p-3 rounded-xl mb-2 ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
            <p className={`text-xs leading-relaxed ${text}`}>{n}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
