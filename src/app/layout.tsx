import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const interSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserratArabic = localFont({
  src: "./fonts/Montserrat-Arabic/Montserrat-Arabic Regular/Montserrat-Arabic Regular.ttf",
  variable: "--font-script",
  weight: "400",
});

const rawgly = localFont({
  src: "./fonts/RawglyRegular.otf",
  variable: "--font-rawgly",
  weight: "400",
});

export const metadata: Metadata = {
  title: "CODEX | English Strategy & Practice",
  description: "Treinamento especializado em conversação e estratégia de fluência em Cordeiro/RJ. Consultoria de idioma completa do Básico (A1) ao Avançado (C2).",
  keywords: ["inglês", "fluência", "curso de inglês Cordeiro RJ", "consultoria de idioma", "business english", "A1 ao C2", "Codex Fluency"],
  metadataBase: new URL("https://natanvalladao.com.br"),
  openGraph: {
    title: "CODEX | English Strategy & Practice",
    description: "Treinamento especializado em conversação e estratégia de fluência em Cordeiro/RJ.",
    url: "https://natanvalladao.com.br",
    siteName: "Codex Fluency",
    images: [
      {
        url: "/images/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Codex Fluency - English Strategy & Practice"
      }
    ],
    locale: "pt_BR",
    type: "website",
  },
  manifest: "/manifest.json",
  twitter: {
    card: "summary_large_image",
    title: "CODEX | English Strategy & Practice",
    description: "Consultoria de idioma completa do Básico ao Avançado.",
    images: ["/images/opengraph-image.png"],
  }
};

export const viewport = {
  themeColor: "#1a1a1a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${interSans.variable} ${playfairDisplay.variable} ${montserratArabic.variable} ${rawgly.variable} h-full antialiased`}
    >
      <head>
        <link rel="preload" as="video" href="https://res.cloudinary.com/dbe2dazyf/video/upload/q_auto/f_auto/v1776989862/Hero_dtit12.mp4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Codex Fluency",
              "url": "https://natanvalladao.com.br",
              "logo": "https://natanvalladao.com.br/images/opengraph-image.png",
              "description": "Treinamento especializado em conversação e estratégia de fluência em Cordeiro/RJ.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Cordeiro",
                "addressRegion": "RJ",
                "addressCountry": "BR"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+55-21-98405-5465",
                "contactType": "customer service"
              }
            })
          }}
        />
      </head>
      <body className="font-sans min-h-full flex flex-col bg-[#fdf7f2] text-[#1a1a1a]">
        {children}
      </body>
    </html>
  );
}
