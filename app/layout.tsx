import type { Metadata } from "next";
import { Inter, Quantico } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const quantico = Quantico({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quantico",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home | Gatrons Development",
  description: "Gatrons Development",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${quantico.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}