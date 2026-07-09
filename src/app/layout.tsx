import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "TitusHouse — Ofertas de Tecnologia com Menor Preço na Amazon",
    template: "%s | TitusHouse",
  },
  description:
    "As melhores ofertas de smartphone, notebook, fone, monitor e mais tecnologia com desconto real na Amazon. Preços verificados, links de afiliado transparentes.",
  metadataBase: new URL("https://titushouse.vercel.app"),
  openGraph: {
    type: "website",
    siteName: "TitusHouse",
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body className="flex min-h-screen flex-col bg-secondary text-primary antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
