import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import { SupabaseProvider } from '@/components/providers/SupabaseProvider'
import { Toaster } from '@/components/ui/Toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'BloodStrike Mods - Download & Share Mods',
  description: 'Download and share BloodStrike mods. Aimbot, Wallhack, ESP, Skin hacks and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gradient-to-br from-gray-900 to-black text-gray-100 min-h-screen`}>
        <SupabaseProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
            <footer className="mt-auto border-t border-gray-800 py-6">
              <div className="container mx-auto px-4 text-center text-gray-500">
                <p>© 2024 BloodStrike Mods. This website is for educational purposes only.</p>
                <p className="text-sm mt-2">All mods are uploaded by users. Use at your own risk.</p>
              </div>
            </footer>
          </div>
          <Toaster />
        </SupabaseProvider>
      </body>
    </html>
  )
}