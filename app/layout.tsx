import type React from "react"
import type { Metadata } from "next"
import { Cinzel, Crimson_Text, Noto_Sans_Kannada } from "next/font/google"
import "./globals.css"

// Configure fonts with Next.js font optimization
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
})

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-crimson-text",
  display: "swap",
})

const notoSansKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-kannada",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Hubballi-Dharwad Cultural Guide | ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಸಾಂಸ್ಕೃತಿಕ ಮಾರ್ಗದರ್ಶಿ",
  description:
    "Discover the authentic cultural heritage of Hubballi-Dharwad twin cities. Explore temples, heritage hotels, and cultural events in both English and Kannada.",
  keywords: "Hubballi, Dharwad, Karnataka, temples, cultural heritage, tourism, Kannada, North Karnataka",
  authors: [{ name: "Hubballi-Dharwad Cultural Guide Team" }],
  openGraph: {
    title: "Hubballi-Dharwad Cultural Guide",
    description: "Explore the rich cultural heritage of twin cities",
    type: "website",
    locale: "en_IN",
    alternateLocale: "kn_IN",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${crimsonText.variable} ${notoSansKannada.variable}`}>
      <head>
        <link rel="alternate" hrefLang="kn" href="/kn" />
        <link rel="alternate" hrefLang="en" href="/en" />
        <link rel="canonical" href="https://hubballi-dharwad-guide.com" />
      </head>
      <body className={crimsonText.className}>{children}</body>
    </html>
  )
}
