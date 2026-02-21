'use client';

import Link from 'next/link';
import { ArrowRight, CalendarPlus, HeartHandshake, MapPin } from 'lucide-react';
import { EventCard } from '@/components/ui/EventCard';
import { useTranslation } from '@/lib/i18n/contexts/LanguageContext';

export function HomeContent({ upcomingEvents }: { upcomingEvents: any[] }) {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col gap-16 py-8 pb-20">

            {/* Hero Section */}
            <section className="relative text-center rounded-3xl overflow-hidden bg-brand-900 py-24 px-6 md:px-12 shadow-xl border border-white/10 isolate">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                    <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[150%] rounded-full bg-gradient-to-tr from-brand-600/40 to-brand-400/20 blur-3xl transform rotate-12"></div>
                    <div className="absolute -bottom-[20%] -left-[10%] w-[40%] h-[120%] rounded-full bg-gradient-to-tr from-accent-500/20 to-brand-500/10 blur-3xl transform -rotate-45"></div>
                </div>

                <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-100 text-sm font-medium border border-white/10 mb-2 backdrop-blur-md">
                        <HeartHandshake size={16} />
                        <span>{t.home.heroBadge}</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
                        {t.home.heroTitle.split('Outreach')[0]}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-200 to-white">NE Engage</span>
                        {t.home.heroTitle.split('Outreach')[1]}
                    </h1>

                    <p className="text-lg md:text-xl text-brand-100/90 leading-relaxed max-w-2xl">
                        {t.home.heroSubtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                        <Link href="/events" className="btn-primary bg-white text-brand-900 hover:bg-brand-50 border border-transparent shadow-lg text-lg px-8 py-3 w-full sm:w-auto">
                            {t.home.getStarted}
                        </Link>
                        <Link href="#how-it-works" className="btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-lg px-8 py-3 w-full sm:w-auto">
                            {t.home.howItWorks}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Statistics */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 py-8 bg-surface-card rounded-3xl shadow-sm border border-surface-border">
                <div className="flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-3xl font-bold text-brand-600 mb-1">50+</span>
                    <span className="text-sm font-medium text-text-secondary">{t.home.stats.events}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-3xl font-bold text-brand-600 mb-1">1.2k</span>
                    <span className="text-sm font-medium text-text-secondary">{t.home.stats.volunteers}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-3xl font-bold text-brand-600 mb-1">12</span>
                    <span className="text-sm font-medium text-text-secondary">{t.home.stats.neighborhoods}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-3xl font-bold text-brand-600 mb-1">8k</span>
                    <span className="text-sm font-medium text-text-secondary">{t.home.stats.hours}</span>
                </div>
            </section>

            {/* Action Cards */}
            <section id="how-it-works" className="grid md:grid-cols-2 gap-8">
                <div className="card group p-8 bg-gradient-to-br from-surface-card to-brand-50/30 border-brand-100 hover:border-brand-200">
                    <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <CalendarPlus size={28} />
                    </div>
                    <h2 className="text-2xl font-bold mb-3 text-text-primary">{t.home.hostEvent.title}</h2>
                    <p className="text-text-secondary leading-relaxed mb-6">
                        {t.home.hostEvent.description}
                    </p>
                    <Link href="/events/new" className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 transition-colors group/link mt-auto">
                        {t.home.hostEvent.link} <ArrowRight size={18} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="card group p-8 bg-gradient-to-br from-surface-card to-brand-50/30 border-brand-100 hover:border-brand-200">
                    <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <MapPin size={28} />
                    </div>
                    <h2 className="text-2xl font-bold mb-3 text-text-primary">{t.home.discover.title}</h2>
                    <p className="text-text-secondary leading-relaxed mb-6">
                        {t.home.discover.description}
                    </p>
                    <Link href="/events" className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 transition-colors group/link mt-auto">
                        {t.home.discover.link} <ArrowRight size={18} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* Dynamic Upcoming Events Section */}
            {upcomingEvents.length > 0 && (
                <section className="flex flex-col gap-6">
                    <div className="flex justify-between items-end mb-4 border-b border-surface-border pb-4">
                        <div>
                            <h2 className="text-3xl font-bold text-text-primary mb-2">{t.home.upcomingEvents}</h2>
                            <p className="text-text-secondary">{t.home.heroSubtitle.slice(0, 50)}...</p>
                        </div>
                        <Link href="/events" className="hidden sm:flex items-center text-brand-600 font-semibold hover:text-brand-700 transition-colors group/link mb-1">
                            {t.home.viewAll} <ArrowRight size={18} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {upcomingEvents.map((event: any) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>

                    <Link href="/events" className="sm:hidden btn-outline w-full justify-center">
                        {t.home.viewAll}
                    </Link>
                </section>
            )}

        </div>
    );
}
