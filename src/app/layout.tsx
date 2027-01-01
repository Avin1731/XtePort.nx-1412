import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { Footer } from "@/components/layout/footer";
import VisitorTracker from "@/components/analytics/VisitorTracker";
// Pastikan import path ini sesuai dengan lokasi file wrapper yang kamu buat
import ChatWidgetWrapper  from "@/components/chat/chat-widget-wrapper";
import { getServerLocale } from "@/lib/i18n-server";
import {
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/favicon-a1412-clean.svg",
    shortcut: "/favicon-a1412-clean.svg",
    apple: "/favicon-a1412-clean.svg",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <VisitorTracker />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider initialLocale={locale}>
            <main className="flex-1">{children}</main>

            {/* 👇 UPDATE DISINI: Gunakan Wrapper agar chatbot hilang di Dashboard */}
            <ChatWidgetWrapper />

            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}