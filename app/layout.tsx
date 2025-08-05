
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import dynamic from "next/dynamic";

const ChatbotClient = dynamic(() => import("@/components/chatbot").then(mod => ({ default: mod.Chatbot })), {
  ssr: false,
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Property Kuya - Your Guide to Buying Property Abroad",
  description: "Property Kuya helps U.S.-based buyers invest in overseas property with confidence, culture, and care. Expert guidance for international real estate investment.",
  keywords: "overseas property, international real estate, property investment, Philippines property, Mexico property, Portugal property, Costa Rica property, Filipino-American real estate",
  authors: [{ name: "Property Kuya" }],
  creator: "Property Kuya",
  openGraph: {
    title: "Property Kuya - Your Guide to Buying Property Abroad",
    description: "Expert guidance for U.S.-based buyers investing in overseas property. Trusted, culturally-aware service for international real estate investment.",
    url: "https://propertykuya.com",
    siteName: "Property Kuya",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Property Kuya - Your Guide to Buying Property Abroad",
    description: "Expert guidance for U.S.-based buyers investing in overseas property.",
    creator: "@propertykuya",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0C1A2A" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-white">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatbotClient />
      </body>
    </html>
  );
}
