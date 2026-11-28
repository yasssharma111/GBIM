import type { Metadata } from "next";
import {
  Poppins,
  DM_Sans,
  Instrument_Sans,
  IBM_Plex_Sans,
  Kaushan_Script,
} from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const brushScript = Kaushan_Script({
  variable: "--font-brush",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "GBIM — SEO Services Beyond Traditional Search",
  description:
    "For Businesses Looking Beyond Traditional SEO. Smart SEO, AI Search (AEO & GEO), and data-driven strategies that drive rankings, traffic, and business growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${dmSans.variable} ${instrumentSans.variable} ${ibmPlexSans.variable} ${brushScript.variable}`}
    >
      <body className="bg-white text-black antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
