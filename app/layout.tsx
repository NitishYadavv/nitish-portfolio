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
  title: "Nitish Yadav — Product & AI Engineer",
  description: "Nitish Yadav — end-to-end product engineering across full-stack software, applied AI and cloud-native automation.",
  openGraph: {
    title: "Nitish Yadav — Product & AI Engineer",
    description: "From problem to logic, code, solution and automation.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${dmMono.variable} ${italiana.variable}`}>
        {children}
      </body>
    </html>
  );
}
