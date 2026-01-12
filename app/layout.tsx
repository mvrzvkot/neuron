import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KNFM neuron - Koło Naukowe Fizyki Medycznej",
  description:
    'Koło Naukowe Fizyki Medycznej „neuron" - rozwijamy wiedzę w zakresie fizyki medycznej, diagnostyki obrazowej i metod diagnostycznych.',
  keywords: [
    "fizyka medyczna",
    "diagnostyka obrazowa",
    "MRI",
    "DWI",
    "VEP",
    "neuralgia nerwu trójdzielnego",
    "koło naukowe",
  ],
  author: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "KNFM neuron - Koło Naukowe Fizyki Medycznej",
    description: "Rozwijamy wiedzę w zakresie fizyki medycznej i diagnostyki obrazowej",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <body className={`font-sans antialiased`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
