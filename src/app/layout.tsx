import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Calendar, Home, MapPin, Users, LogOut, User as UserIcon } from "lucide-react";
import { auth, signOut } from "@/auth";
import "@/env";

import { LanguageProvider } from "@/lib/i18n/contexts/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { SpeechControl } from "@/components/accessibility/SpeechControl";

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
        <LanguageProvider>
          <Navbar session={session} />

          {/* Main Content Area */}
          <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            {children}
          </main>
          <SpeechControl />
        </LanguageProvider>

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
