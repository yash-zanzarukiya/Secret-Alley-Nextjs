import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AuthProvider from "@/context/AuthProvider";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://secretalley.app";
const defaultDescription =
  "Share one link and receive honest anonymous messages without anyone needing an account. Pause new notes or delete messages anytime from your private inbox.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Secret Alley",
    template: "%s · Secret Alley",
  },
  description: defaultDescription,
  applicationName: "Secret Alley",
  keywords: [
    "anonymous messages",
    "anonymous feedback",
    "private inbox",
    "feedback link",
    "secret alley",
  ],
  openGraph: {
    type: "website",
    siteName: "Secret Alley",
    title: "Secret Alley: Hear what people really think.",
    description: defaultDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Secret Alley: Hear what people really think.",
    description: defaultDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <SpeedInsights />
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
