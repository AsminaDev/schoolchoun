import type { Metadata } from "next";
import { inter, notoDevanagari } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { PushNotificationProvider } from "@/components/PushNotificationProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Schoolchoun Jhapa",
    default: "Schoolchoun Jhapa - Modern News & Public Notices Portal",
  },
  description:
    "Digital news and information platform for local communities in Jhapa. Politics, education, sports, notices, event updates and more.",
  keywords: [
    "Schoolchoun",
    "Jhapa",
    "News",
    "Notices",
    "Nepal",
    "Local News Jhapa",
  ],
  openGraph: {
    type: "website",
    locale: "ne_NP",
    url: "https://schoolchoun-jhapa.com",
    title: "Schoolchoun Jhapa",
    description: "Modern News Portal & Public Information Platform",
    siteName: "Schoolchoun Jhapa",
  },
  twitter: {
    card: "summary_large_image",
    title: "Schoolchoun Jhapa",
    description: "Modern News Portal & Public Information Platform",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ne"
      suppressHydrationWarning
      className={`${inter.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <PushNotificationProvider>
              {children}
            </PushNotificationProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
