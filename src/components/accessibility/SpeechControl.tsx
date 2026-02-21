'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Languages, Check, Compass } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/contexts/LanguageContext';
import { useRouter, usePathname } from 'next/navigation';

export function SpeechControl() {
    const { t, language, setLanguage } = useTranslation();
    const router = useRouter();
    const pathname = usePathname();
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [detectedLang, setDetectedLang] = useState<string | null>(null);
    const [showPrompt, setShowPrompt] = useState(false);
    const [commandFeedback, setCommandFeedback] = useState<string | null>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = language === 'en' ? 'en-US' : 'es-ES';

            recognitionRef.current.onresult = (event: any) => {
                const text = event.results[0][0].transcript;
                setTranscript(text);
                setIsListening(false);

                // 1. Check for navigation commands first
                const handled = handleCommand(text);

                // 2. If not a command, try language detection
                if (!handled) {
                    detectLanguage(text);
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error:', event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, [language, pathname]);

    const handleCommand = (text: string): boolean => {
        const lowerText = text.toLowerCase();

        const commands = [
            {
                keywords: ['home', 'inicio', 'casa', 'principal'],
                path: '/',
                label: language === 'en' ? 'Going Home' : 'Yendo al Inicio'
            },
            {
                keywords: ['events', 'eventos', 'voluntariado', 'volunteer'],
                path: '/events',
                label: language === 'en' ? 'Opening Events' : 'Abriendo Eventos'
            },
            {
                keywords: ['map', 'mapa', 'ubicaciones', 'donde'],
                path: '/events/map',
                label: language === 'en' ? 'Showing Map' : 'Mostrando Mapa'
            },
            {
                keywords: ['calendar', 'calendario', 'agenda'],
                path: '/events/calendar',
                label: language === 'en' ? 'Viewing Calendar' : 'Viendo Calendario'
            }
        ];

        for (const cmd of commands) {
            if (cmd.keywords.some(k => lowerText.includes(k))) {
                setCommandFeedback(cmd.label);
                router.push(cmd.path);
                setTimeout(() => {
                    setCommandFeedback(null);
                    setTranscript('');
                }, 2000);
                return true;
            }
        }

        // Search command: "search for [query]"
        const searchTriggers = language === 'en' ? ['search for', 'find'] : ['buscar', 'busca'];
        for (const trigger of searchTriggers) {
            if (lowerText.startsWith(trigger)) {
                const query = lowerText.replace(trigger, '').trim();
                if (query) {
                    setCommandFeedback(language === 'en' ? `Searching for ${query}` : `Buscando ${query}`);
                    router.push(`/events?search=${encodeURIComponent(query)}`);
                    setTimeout(() => {
                        setCommandFeedback(null);
                        setTranscript('');
                    }, 2000);
                    return true;
                }
            }
        }

        return false;
    };

    const detectLanguage = (text: string) => {
        const spanishWords = [
            'hola', 'evento', 'mapa', 'inicio', 'ayuda', 'gracias', 'donde', 'cuando',
            'quiero', 'necesito', 'buscar', 'por', 'favor', 'como', 'esta', 'puedo'
        ];
        const englishWords = [
            'hello', 'event', 'map', 'home', 'help', 'thanks', 'where', 'when',
            'want', 'need', 'search', 'please', 'would', 'like', 'how', 'find'
        ];

        const lowerText = text.toLowerCase().split(/\s+/);
        let esCount = 0;
        let enCount = 0;

        lowerText.forEach(word => {
            if (spanishWords.includes(word)) esCount++;
            if (englishWords.includes(word)) enCount++;
        });

        if (esCount > enCount && language !== 'es' && esCount >= 1) {
            setDetectedLang('es');
            setShowPrompt(true);
        } else if (enCount > esCount && language !== 'en' && enCount >= 1) {
            setDetectedLang('en');
            setShowPrompt(true);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            setTranscript('');
            setDetectedLang(null);
            setShowPrompt(false);
            setCommandFeedback(null);
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    if (!recognitionRef.current && typeof window !== 'undefined') return null;

    return (
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4 pointer-events-none">
            {/* Command Feedback */}
            {commandFeedback && (
                <div className="bg-brand-600 text-white px-6 py-3 rounded-2xl shadow-2xl pointer-events-auto flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-300">
                    <Compass size={20} className="animate-spin-slow" />
                    <span className="font-bold">{commandFeedback}</span>
                </div>
            )}

            {/* Prompt Toast */}
            {showPrompt && (
                <div className="bg-surface-card border border-brand-200 shadow-2xl p-5 rounded-2xl max-w-sm pointer-events-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="flex items-start gap-4">
                        <div className="bg-brand-100 p-2 rounded-xl text-brand-600">
                            <Languages size={24} />
                        </div>
                        <div className="flex-1 space-y-2">
                            <p className="font-bold text-text-primary">
                                {language === 'en'
                                    ? `Detected Spanish Speech`
                                    : `Idioma Inglés Detectado`}
                            </p>
                            <p className="text-sm text-text-secondary">
                                {t.speech.suggestSwitch.replace('{lang}', detectedLang === 'en' ? 'English' : 'Español')}
                            </p>
                            <div className="flex gap-2 pt-1">
                                <button
                                    onClick={() => {
                                        setLanguage(detectedLang as any);
                                        setShowPrompt(false);
                                    }}
                                    className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1"
                                >
                                    <Check size={14} /> {t.speech.switch.replace('{lang}', detectedLang === 'en' ? 'English' : 'Español')}
                                </button>
                                <button
                                    onClick={() => setShowPrompt(false)}
                                    className="btn-outline text-xs px-3 py-1.5"
                                >
                                    {t.speech.keep}
                                </button>
                            </div>
                        </div>
                        <button onClick={() => setShowPrompt(false)} className="text-text-tertiary hover:text-text-secondary">
                            <X size={18} />
                        </button>
                    </div>
                </div>
            )}

            {/* Transcript Display */}
            {transcript && !showPrompt && !commandFeedback && (
                <div className="bg-text-primary text-white px-4 py-2 rounded-full text-sm shadow-xl pointer-events-auto flex items-center gap-3 animate-in fade-in zoom-in duration-200">
                    <Mic size={14} className="text-brand-400" />
                    <span>{t.speech.understood.replace('{text}', transcript)}</span>
                    <button onClick={() => setTranscript('')} className="ml-1 opacity-50 hover:opacity-100">
                        <X size={14} />
                    </button>
                </div>
            )}

            {/* Main Toggle Button */}
            <div className="pointer-events-auto flex items-center gap-3">
                {isListening && (
                    <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-brand-600 font-bold text-sm shadow-sm animate-pulse border border-brand-100">
                        {t.speech.listening}
                    </span>
                )}
                <button
                    onClick={toggleListening}
                    className={`h-16 w-16 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-95 ${isListening
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow-brand-500/20 shadow-brand-500/10'
                        }`}
                >
                    {isListening ? <MicOff size={28} /> : <Mic size={28} />}
                </button>
            </div>
        </div>
    );
}
