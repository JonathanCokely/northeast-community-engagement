import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Calendar, Home, MapPin, Users, LogOut, User as UserIcon } from "lucide-react";
import { auth, signOut } from "@/auth";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Northeast Community Engagement",
  description: "Discover and participate in local volunteer events in the Northeast neighborhood.",
  keywords: "community, volunteer, events, neighborhood, engagement",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#4f46e5",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex flex-col min-h-screen">
        {/* Navigation Bar */}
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
                  Events
                </Link>
                <Link href="/events/map" className="text-text-secondary hover:text-brand-600 font-medium transition-colors flex items-center gap-2">
                  <MapPin size={18} />
                  Map View
                </Link>
                <div className="h-6 w-px bg-surface-border"></div>

                {session ? (
                  <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="text-brand-700 font-bold hover:text-brand-800 transition-colors flex items-center gap-2">
                      <UserIcon size={18} />
                      {session.user?.name || 'Profile'}
                    </Link>
                    <form action={async () => {
                      "use server";
                      await signOut({ redirectTo: "/" });
                    }}>
                      <button type="submit" className="text-text-secondary hover:text-red-500 transition-colors font-medium">
                        Log Out
                      </button>
                    </form>
                  </div>
                ) : (
                  <Link href="/login" className="btn-primary">
                    Sign In
                  </Link>
                )}
              </div>

              {/* Mobile Menu Button - Placeholder */}
              <div className="sm:hidden flex items-center">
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

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {children}
        </main>

        {/* Footer */}
        <footer className="mt-auto py-8 text-center text-text-tertiary text-sm max-w-7xl mx-auto px-4 w-full">
          <div className="pt-8 border-t border-surface-border flex flex-col sm:flex-row justify-between items-center">
            <p>© {new Date().getFullYear()} Northeast Community Engagement. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-brand-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-600 transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
