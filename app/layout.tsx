import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Moviefield SAG Prep OS',
  description: 'Prepare production paperwork faster.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${geist.className} min-h-full bg-white text-[#0a1628]`}>
        <nav className="bg-[#0a1628] text-white px-6 py-4 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-sm">M</div>
            <div>
              <p className="font-bold text-sm leading-tight">Moviefield SAG Prep OS</p>
              <p className="text-xs text-gray-400">Prepare production paperwork faster.</p>
            </div>
          </div>
          <a href="/dashboard" className="text-xs text-gray-400 hover:text-white transition-colors">
            Dashboard
          </a>
        </nav>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}
