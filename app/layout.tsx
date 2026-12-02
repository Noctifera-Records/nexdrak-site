import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import { NotificationProvider } from "@/components/notification-system"
import ErrorBoundary from "@/components/error-boundary"
import { HydrationFix } from "@/components/hydration-fix"
import StructuredData from "./structured-data"
import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import FooterBar from "@/components/footer-bar"
import GlobalBackground from "@/components/global-background"
import CookieNotice from "@/components/cookie-notice"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://nexdrak.com'),
  title: {
    default: 'NexDrak',
    template: '%s | NexDrak',
  },
  description: 'Official NexDrak Website, Drop the bass.',
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'NexDrak',
    description: 'Official website of NexDrak, electronic music artist. Listen to the latest releases, see tour dates, and explore exclusive content.',
    url: 'https://nexdrak.com',
    siteName: 'NexDrak',
    locale: 'en_US',
    type: 'website',
    images: ['/nexdrak_opengraph.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home | NexDrak',
    description: 'Official NexDrak Website, Drop the bass',
    images: ['/nexdrak_opengraph.webp'],
    creator: '@nexdrak',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="describedby" href="/llms.txt" />
        <StructuredData />
      </head>
      <body className={`${inter.className} min-h-screen bg-white dark:bg-black text-black dark:text-white antialiased overflow-x-hidden transition-colors duration-300`}>
        <ErrorBoundary>
          <HydrationFix>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem={true}
              disableTransitionOnChange
            >
              <NotificationProvider>
                <GlobalBackground />
                <Navbar />
                <main className="flex-grow flex flex-col relative z-0">
                  {children}
                </main>
                <FooterBar />
                <CookieNotice />
                <Toaster />
                <SonnerToaster />
              </NotificationProvider>
            </ThemeProvider>
          </HydrationFix>
        </ErrorBoundary>
      </body>
    </html>
  )
}
