import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

import Footer from "@/components/Layout/Footer/Footer";
import Navigation from "@/components/Layout/Navigation/Navigation";
import { getNavData } from "@/utils/sanityPageData";
import { baseOpenGraph, baseTwitter } from "@/utils/metadata";
import StructuredData from "@/app/StructuredData";
import { GoogleTag } from "@/components/analytics/GoogleTag/GoogleTag";
import { ContactTracking } from "@/components/analytics/ContactTracking/ContactTracking";
import { CookieConsent } from "@/components/analytics/CookieConsent/CookieConsent";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/styles/globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Olga Noszczyk – Kosmetologia Estetyczna i Regeneracyjna Warszawa",
    template: "%s Warszawa Wawer i Praga Południe | Olga Noszczyk",
  },
  description:
    "Gabinet kosmetologii estetycznej i regeneracyjnej Olgi Noszczyk w Warszawie. Kosmetologia holistyczna i hi-tech: zabiegi na twarz, mezoterapia igłowa, stymulatory tkankowe.",

  openGraph: {
    ...baseOpenGraph,
    url: "https://www.olganoszczyk.pl/",
  },

  twitter: baseTwitter,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navData = await getNavData();

  return (
    <html lang="pl" style={{ scrollBehavior: "auto" }}>
      <body className={`${montserrat.className} antialiased`}>
        <link
          rel="me"
          href="https://www.facebook.com/OlgaNoszczykKosmetologia"
        />
        <link
          rel="me"
          href="https://www.instagram.com/olganoszczyk.kosmetologia/"
        />
        <link
          rel="me"
          href="https://booksy.com/pl-pl/13989_olga-noszczyk-kosmetologia-estetyczna-i-regeneracyjna_medycyna-estetyczna_3_warszawa"
        />
        <StructuredData />
        <Navigation navData={navData} />
        <div id="overlay-root" />
        {children}
        <Footer className="mx-auto pb-12.5" />
        <GoogleTag />
        <ContactTracking />
        <CookieConsent />
        <SpeedInsights />
      </body>
    </html>
  );
}
