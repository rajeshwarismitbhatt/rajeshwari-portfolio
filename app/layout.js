import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import BackgroundFX from "@/components/BackgroundFX";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Rajeshwari Ranjeet Dhavale — SAP Datasphere Analyst | Data Engineering",
    template: "%s | Rajeshwari Ranjeet Dhavale",
  },
  description:
    "Rajeshwari Ranjeet Dhavale is an SAP Datasphere Analyst based in Mumbai, India, with nearly two years of experience at Capgemini designing governed cloud data models, integrations and analytics-ready data solutions.",
  keywords: [
    "Rajeshwari Dhavale",
    "SAP Datasphere Analyst",
    "SAP Datasphere Developer",
    "SAP BW/4HANA",
    "Data Engineering",
    "SAP Business Data Cloud",
    "SAP Analytics Cloud",
    "SQL",
    "Data Modeling",
    "Capgemini",
    "Mumbai",
    "Portfolio",
  ],
  authors: [{ name: "Rajeshwari Ranjeet Dhavale" }],
  creator: "Rajeshwari Ranjeet Dhavale",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Rajeshwari Ranjeet Dhavale — SAP Datasphere Analyst",
    title: "Rajeshwari Ranjeet Dhavale — SAP Datasphere Analyst",
    description:
      "Building intelligent data experiences with SAP Datasphere — governed data models, integration and analytics-ready data.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajeshwari Ranjeet Dhavale — SAP Datasphere Analyst",
    description:
      "Building intelligent data experiences with SAP Datasphere — governed data models, integration and analytics-ready data.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  themeColor: "#05060e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-lg bg-aqua px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <BackgroundFX />
        <CursorGlow />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
