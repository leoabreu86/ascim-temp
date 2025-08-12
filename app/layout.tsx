import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Associação dos Servidores Civis e Militares",
  description: "ASCIM - Entidade de direito privado que representa Servidores Civis, Militares e Executivos",
  generator: "v0.app",
  icons: {
    icon: "/ascim-logo.png",
    shortcut: "/ascim-logo.png",
    apple: "/ascim-logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
