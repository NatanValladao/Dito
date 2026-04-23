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
  title: "Codex Fluency | Premium English Courses",
  description: "Old School Values, New School Thinking. Elevate your English with Codex Fluency.",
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
