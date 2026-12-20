import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('shgan_lang');
    return saved === 'en' ? 'en' : 'ar';
  });

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem('shgan_lang', lang);
  }, [lang]);

  const toggleLanguage = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));

  const t = (arText, enText) => (lang === 'ar' ? arText : enText);

  const pick = (obj, baseField) => {
    if (!obj) return '';
    return obj[`${baseField}_${lang}`] || obj[`${baseField}_en`] || obj[`${baseField}_ar`] || '';
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isRtl: lang === 'ar',
        setLang,
        toggleLanguage,
        t,
        pick,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
