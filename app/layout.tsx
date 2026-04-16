import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Selase I.T. Solutions - Professional IT Services in Ghana',
  description: 'We Design, Build & Fix Digital Systems for Businesses. Professional IT support, web development, graphic design, and CAD services for businesses across Ghana.',
  keywords: 'IT Solutions, Web Development, Graphic Design, CAD Design, Ghana, Business Technology, IT Support',
  authors: [{ name: 'Augustine Selase Adotri' }],
  openGraph: {
    title: 'Selase I.T. Solutions',
    description: 'Professional IT services for businesses in Ghana',
    type: 'website',
    locale: 'en_GH',
    url: 'https://selaseitsolutions.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selase I.T. Solutions',
    description: 'Professional IT services for businesses in Ghana',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <Navbar />
            <main className="relative">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
