import type { Metadata, Viewport } from "next";
import { Archivo_Narrow, Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { PRICING_TIERS, SITE } from "@/lib/content";
import "./globals.css";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dito por Natan Valladão — Aulas particulares de inglês sob demanda",
  description:
    "Aulas particulares de inglês ao vivo com simulações reais para tech, carreira e provas (FCE e Linguaskill), com guia visual e cola rápida toda semana. Planos a partir de R$ 350/mês.",
  metadataBase: new URL(SITE.domain),
  openGraph: {
    title: "Dito por Natan Valladão — Inglês que acompanha o seu nível",
    description:
      "Aulas particulares 1 a 1 com preparo no seu nicho, simulação ao vivo e guia visual + cola rápida toda semana.",
    url: SITE.domain,
    siteName: "Dito por Natan Valladão",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4EFE6",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Dito — Aulas particulares de inglês por Natan Valladão",
  url: SITE.domain,
  areaServed: "BR",
  availableLanguage: ["pt-BR", "en"],
  provider: {
    "@type": "Person",
    name: "Natan Valladão",
    email: SITE.email,
    telephone: SITE.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cordeiro",
      addressRegion: "RJ",
      addressCountry: "BR",
    },
  },
  offers: [
    {
      "@type": "Offer",
      name: PRICING_TIERS.completo.name,
      price: PRICING_TIERS.completo.price,
      priceCurrency: "BRL",
      description: PRICING_TIERS.completo.audience,
    },
    {
      "@type": "Offer",
      name: PRICING_TIERS.essencial.name,
      price: PRICING_TIERS.essencial.price,
      priceCurrency: "BRL",
      description: PRICING_TIERS.essencial.audience,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivoNarrow.variable} ${instrumentSerif.variable} ${hankenGrotesk.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
