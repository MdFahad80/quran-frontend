import '@/styles/globals.css'
import ClientShell from './ClientShell'

export const metadata = {
  title: {
    default: 'Quran Web App',
    template: '%s | Quran Web App',
  },
  description: 'Read, explore and search the Holy Quran with beautiful Arabic text and English translations.',
  keywords: ['Quran', 'Islamic', 'Arabic', 'Translation', 'Surah', 'Ayah'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Scheherazade+New:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  )
}
