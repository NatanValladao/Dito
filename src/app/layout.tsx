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
  openGraph: {
    title: "CODEX | English Strategy & Practice",
    description: "Treinamento especializado em conversação e estratégia de fluência.",
    url: "https://natanvalladao.com.br",
    siteName: "Codex Fluency",
    images: [
      {
        url: "https://res.cloudinary.com/dbe2dazyf/image/upload/q_auto/f_auto/v1776989862/Hero_dtit12.jpg",
        width: 1200,
        height: 630,
      }
    ],
    locale: "pt_BR",
    type: "website",
  },
  manifest: "/manifest.json",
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
      lang="en"
      className={`${interSans.variable} ${playfairDisplay.variable} ${montserratArabic.variable} ${rawgly.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-full flex flex-col bg-[#fdf7f2] text-[#1a1a1a]">
        {children}
      </body>
    </html>
  );
}
