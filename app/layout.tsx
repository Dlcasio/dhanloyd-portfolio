import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhanloyd-portfolio.vercel.app"),
  title: "Dhanloyd Casio | Full Stack Developer & ICT Instructor",
  description:
    "Dhanloyd Casio is a full stack developer (React, Next.js, Node.js, .NET) and ICT instructor based in Zamboanga Sibugay, Philippines. Portfolio featuring RaidKhalid & Co. and the CAFGU Lending System.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dhanloyd Casio | Full Stack Developer & ICT Instructor",
    description:
      "Full stack developer and ICT instructor in the Philippines.",
    url: "/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
