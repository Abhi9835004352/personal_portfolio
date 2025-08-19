import type React from "react"
import type { Metadata } from "next"
import { Outfit, Kalam, Fredoka } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
})

const kalam = Kalam({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-handwriting",
})

const fredoka = Fredoka({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-creative",
})

export const metadata: Metadata = {
  title: "Daniel Sun - Design Partner for SaaS and Web3",
  description: "Meet your trusted design partner, crafting strong brands for SaaS and Web3.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${kalam.variable} ${fredoka.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
