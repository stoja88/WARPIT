import './globals.css'
import Link from 'next/link'
import Image from 'next/image'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Providers } from './providers'
import { Toaster } from 'sonner'
import { 
  Shield, 
  Globe, 
  Plus, 
  BookOpen, 
  Terminal
} from 'lucide-react'

export const metadata = {
  title: 'MSX International · Portal de Soporte IT',
  description: 'Portal corporativo de soporte IT con Next.js, PostgreSQL y autenticación segura',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Providers>
          <div className="relative">
            <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur dark:bg-slate-900/80 border-slate-200 dark:border-slate-800">
              <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                <Link href="/" className="flex items-center gap-3 font-semibold text-base tracking-tight text-slate-900 dark:text-slate-100">
                  <Image 
                    src="/msx.png" 
                    alt="MSX International" 
                    width={36} 
                    height={36} 
                    className="rounded"
                  />
                  <div>
                    <span className="block">MSX International</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Portal IT</span>
                  </div>
                </Link>
                
                <div className="flex items-center gap-2">
                  <Link 
                    href="/tickets/new" 
                    className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md font-medium border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 transition"
                  >
                    <Plus className="h-4 w-4" />
                    Nuevo Ticket
                  </Link>
                  <Link 
                    href="/kb" 
                    className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md font-medium border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 transition"
                  >
                    <BookOpen className="h-4 w-4" />
                    Knowledge Base
                  </Link>
                  <Link 
                    href="/admin/login" 
                    className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md font-medium border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 transition"
                  >
                    <Terminal className="h-4 w-4" />
                    Admin
                  </Link>
                  <ThemeToggle />
                </div>
              </nav>
            </header>
            
            <main className="mx-auto max-w-7xl px-4 py-8">
              {children}
            </main>
            
            <footer className="border-t bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
              <div className="mx-auto max-w-7xl px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-3">
                    <Image 
                      src="/msx.png" 
                      alt="MSX International" 
                      width={28} 
                      height={28} 
                      className="opacity-90"
                    />
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      <p className="font-medium">© {new Date().getFullYear()} MSX International</p>
                      <p className="text-xs">Portal IT · Next.js & PostgreSQL</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 text-xs">
                    <div className="flex items-center gap-1">
                      <Shield className="h-4 w-4" />
                      <span>Seguro</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Globe className="h-4 w-4" />
                      <span>Global</span>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          </div>
          <Toaster richColors position="bottom-right" theme="system" />
        </Providers>
      </body>
    </html>
  )
}

