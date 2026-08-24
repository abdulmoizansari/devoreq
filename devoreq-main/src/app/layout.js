import './globals.css'

export const metadata = {
  title: 'Devoreq - Digital Innovation Agency',
  description: 'Devoreq is a forward-thinking digital agency specializing in website development, app development, content writing, and digital marketing. We create cutting-edge digital solutions that drive business growth.',
  keywords: 'web development, app development, content writing, digital marketing, digital agency, website design, mobile apps, SEO, content strategy',
  authors: [{ name: 'Devoreq Team' }],
  creator: 'Devoreq',
  publisher: 'Devoreq',
  robots: 'index, follow',
  openGraph: {
    title: 'Devoreq - Digital Innovation Agency',
    description: 'We transform ideas into cutting-edge digital experiences. From stunning websites to powerful applications, we bring your vision to life.',
    url: 'https://devoreq.com',
    siteName: 'Devoreq',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Devoreq - Digital Innovation Agency',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Devoreq - Digital Innovation Agency',
    description: 'We transform ideas into cutting-edge digital experiences. From stunning websites to powerful applications, we bring your vision to life.',
    images: ['/og-image.jpg'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#3B82F6',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  )
}
