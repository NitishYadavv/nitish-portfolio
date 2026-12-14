
import type { Metadata } from "next";
import { DM_Mono, Italiana, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-dm-mono",
});

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-italiana",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nitish-portfolio-xi-nine.vercel.app"),

  title: "Nitish Yadav | Product & AI Engineer",

  description:
    "From problem to logic, code, solution and automation.",

  openGraph: {
    title: "Nitish Yadav | Product & AI Engineer",
    description:
      "From problem to logic, code, solution and automation.",
    url: "https://nitish-portfolio-xi-nine.vercel.app",
    siteName: "Nitish Yadav Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nitish Yadav — Product & AI Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nitish Yadav | Product & AI Engineer",
    description:
      "From problem to logic, code, solution and automation.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${dmMono.variable} ${italiana.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
