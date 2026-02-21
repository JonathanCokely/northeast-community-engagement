'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { en, es, Dictionary, Language } from '../dictionaries';

interface LanguageContextType {
    language: Language;
    t: Dictionary;
    setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>('en');
    const [dictionary, setDictionary] = useState<Dictionary>(en);

    useEffect(() => {
        // Load preference from local storage
        const saved = localStorage.getItem('app-language') as Language;
        if (saved && (saved === 'en' || saved === 'es')) {
            setLanguageState(saved);
            setDictionary(saved === 'es' ? es : en);
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        setDictionary(lang === 'es' ? es : en);
        localStorage.setItem('app-language', lang);
    };

    return (
        <LanguageContext.Provider value={{ language, t: dictionary, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useTranslation() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useTranslation must be used within a LanguageProvider');
    }
    return context;
}
