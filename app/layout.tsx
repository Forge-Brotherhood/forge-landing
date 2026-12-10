import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/Footer";
import { LumenDefs } from "@/components/site/Lumen";
import { APP_STORE_ID } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Forge: Understand the Bible. Grow closer to God.",
    template: "%s | Forge"
  },
  description: "Forge is a Bible with Lumen in it, a guide who explains what you read, knows what you are working on, and connects it to your church and your week.",
  keywords: [
    "Bible app",
    "Bible study",
    "read the Bible",
    "Bible reading plan",
    "Christian app",
    "faith",
    "church",
    "spiritual growth",
    "prayer"
  ],
  authors: [{ name: "Forge" }],
  creator: "Forge",
  publisher: "Forge",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Forge",
    title: "Forge: Understand the Bible. Grow closer to God.",
    description: "Forge is a Bible with Lumen in it, a guide who explains what you read, knows what you are working on, and connects it to your church and your week.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forge: Understand the Bible. Grow closer to God.",
    description: "Forge is a Bible with Lumen in it, a guide who explains what you read, knows what you are working on, and connects it to your church and your week.",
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  },
  manifest: "/site.webmanifest",
  metadataBase: new URL("https://www.forge-app.io"),
  alternates: {
    canonical: "/"
  },
  category: "reference",
  // App Links: lets Facebook, Messenger and others open the iOS app from a shared link.
  appLinks: {
    ios: { url: "forge://", app_store_id: APP_STORE_ID, app_name: "Forge" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0E0D0C" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0D0C" }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Forge",
    description: "Forge is a Bible with Lumen in it, a guide who explains what you read, knows what you are working on, and connects it to your church and your week.",
    url: "https://www.forge-app.io",
    logo: "https://www.forge-app.io/android-chrome-512x512.png",
    sameAs: [
      "https://twitter.com/forgebrotherhood",
      "https://github.com/Forge-Brotherhood"
    ],
    foundingDate: "2025",
    slogan: "Understand the Bible. Grow closer to God."
  };

  return (
    <html lang="en" className="bg-ground">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} font-sans antialiased bg-ground text-white min-h-screen`}
      >
        <GoogleAnalytics />
        <LumenDefs />
        <div className="flex flex-col min-h-screen">
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
