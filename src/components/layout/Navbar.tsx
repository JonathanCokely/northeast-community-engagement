'use client';

import Link from "next/link";
import { Calendar, MapPin, Users, User as UserIcon, Globe, Mic } from "lucide-react";
import { useTranslation } from "@/lib/i18n/contexts/LanguageContext";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { useState } from "react";

export function Navbar({ session }: { session: Session | null }) {
    const { t, language, setLanguage } = useTranslation();
    const [isLangOpen, setIsLangOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full glass-panel mb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo / Brand */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <div className="bg-brand-600 text-white p-2 rounded-xl shadow-sm">
                            <Users size={24} />
                        </div>
                        <Link href="/" className="font-bold text-xl text-text-primary tracking-tight">
                            NE<span className="text-brand-600">Engage</span>
                        </Link>
                    </div>

                    {/* Desktop Nav Actions */}
                    <div className="hidden sm:flex items-center gap-6">
                        <Link href="/events" className="text-text-secondary hover:text-brand-600 font-medium transition-colors flex items-center gap-2">
                            <Calendar size={18} />
                            {t.nav.events}
                        </Link>
                        <Link href="/events/map" className="text-text-secondary hover:text-brand-600 font-medium transition-colors flex items-center gap-2">
                            <MapPin size={18} />
                            {t.nav.map}
                        </Link>

                        {/* Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangOpen(!isLangOpen)}
                                className="text-text-secondary hover:text-brand-600 font-medium transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-bg"
                            >
                                <Globe size={18} />
                                <span className="uppercase">{language}</span>
                            </button>

                            {isLangOpen && (
                                <div className="absolute top-full right-0 mt-2 bg-surface-card border border-surface-border rounded-xl shadow-lg py-2 w-32 z-50 overflow-hidden">
                                    <button
                                        onClick={() => { setLanguage('en'); setIsLangOpen(false); }}
                                        className={`w-full text-left px-4 py-2 hover:bg-brand-50 transition-colors ${language === 'en' ? 'text-brand-600 font-bold' : 'text-text-primary'}`}
                                    >
                                        English
                                    </button>
                                    <button
                                        onClick={() => { setLanguage('es'); setIsLangOpen(false); }}
                                        className={`w-full text-left px-4 py-2 hover:bg-brand-50 transition-colors ${language === 'es' ? 'text-brand-600 font-bold' : 'text-text-primary'}`}
                                    >
                                        Español
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Speech Button - Placeholder for now */}
                        <button className="text-brand-600 hover:bg-brand-50 p-2 rounded-full transition-all border border-brand-100">
                            <Mic size={18} />
                        </button>

                        <div className="h-6 w-px bg-surface-border"></div>

                        {session ? (
                            <div className="flex items-center gap-4">
                                <Link href="/dashboard" className="text-brand-700 font-bold hover:text-brand-800 transition-colors flex items-center gap-2">
                                    <UserIcon size={18} />
                                    {session.user?.name || t.nav.profile}
                                </Link>
                                <button
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                    className="text-text-secondary hover:text-red-500 transition-colors font-medium border-none bg-transparent cursor-pointer"
                                >
                                    {t.nav.logout}
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="btn-primary">
                                {t.nav.login}
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button - Placeholder */}
                    <div className="sm:hidden flex items-center gap-4">
                        <button className="text-brand-600 p-2 rounded-full border border-brand-100">
                            <Mic size={18} />
                        </button>
                        <button className="text-text-secondary hover:text-brand-600 p-2">
                            <span className="sr-only">Open main menu</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
