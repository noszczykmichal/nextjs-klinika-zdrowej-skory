import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

import Footer from "@/components/Layout/Footer/Footer";
import Navigation from "@/components/Layout/Navigation/Navigation";
import { getNavData } from "@/utils/sanityPageData";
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
    default: "Klinika Zdrowej Skóry — Kosmetologia Estetyczna Warszawa",
    template: "%s Warszawa Wawer i Praga Południe | Klinika Zdrowej Skóry",
  },
  description:
    "Klinika Zdrowej Skóry w Warszawie — kosmetologia holistyczna, estetyczna i hi-tech. Zabiegi na twarz, mezoterapia igłowa, stymulatory tkankowe, powiększanie ust.",

  openGraph: {
    title: "Klinika Zdrowej Skóry",
    description:
      "Klinika Zdrowej Skóry to wyjątkowe miejsce stworzone z pasji do piękna.",
    url: "https://www.olganoszczyk.pl/",
    siteName: "Klinika Zdrowej Skóry",
    images: [
      {
        url: "/social_card.jpg",
        width: 1280,
        height: 1023,
        alt: "Klinika Zdrowej Skóry – Twoje miejsce piękna",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Klinika Zdrowej Skóry",
    description:
      "Klinika Zdrowej Skóry to wyjątkowe miejsce stworzone z pasji do piękna.",
    images: ["/social_card.jpg"],
  },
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
        <link rel="me" href="https://www.facebook.com/OlgaNoszczykKlinika" />
        <link
          rel="me"
          href="https://www.instagram.com/klinikazdrowejskory.warszawa"
        />
        <link
          rel="me"
          href="https://booksy.com/pl-pl/13989_olga-noszczyk-klinika-zdrowej-skory_medycyna-estetyczna_3_warszawa"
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
