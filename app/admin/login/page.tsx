"use client"

import { Suspense, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'

function LoginInner() {
  const params = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
        callbackUrl: '/admin/dashboard',
      })
      
      if (res?.error) {
        setError('Credenciales inválidas. Verificar email y contraseña.')
      } else if (res?.ok) {
        // Force redirect to ensure session is properly established
        window.location.replace(res.url || '/admin/dashboard')
        return
      }
    } catch (err) {
      setError('Error de conexión. Intenta nuevamente.')
    }
    
    setLoading(false)
  }

  return (
    <div className="mx-auto max-w-md msx-glass rounded-2xl p-8 shadow-2xl animate-slideUp">
      {/* Header with Logo */}
      <div className="text-center mb-6">
        <div className="flex justify-center mb-4">
          <Image 
            src="/msx.png" 
            alt="MSX International" 
            width={60} 
            height={60} 
            className="animate-pulse-subtle"
          />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          Panel Administrativo
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm">
          MSX International IT Support
        </p>
        {params.get('callbackUrl') && (
          <div className="mt-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--msx-gradient-soft)' }}>
            <p className="text-sm" style={{ color: 'var(--msx-red-dark)' }}>
              🔒 Sesión expirada. Inicia sesión para continuar
            </p>
          </div>
        )}
      </div>

      {/* Login Form */}
      <form onSubmit={login} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-900 dark:text-slate-100 mb-2">
            📧 Correo electrónico
          </label>
          <input 
            autoComplete="username" 
            type="email" 
            placeholder="admin@msxinternational.com"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200" 
            style={{ '--tw-ring-color': 'var(--msx-red)' } as any}
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            required 
            disabled={loading}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-900 dark:text-slate-100 mb-2">
            🔑 Contraseña
          </label>
          <input 
            autoComplete="current-password" 
            type="password" 
            placeholder="Introduce tu contraseña"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200" 
            style={{ '--tw-ring-color': 'var(--msx-red)' } as any}
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            required 
            disabled={loading}
          />
        </div>
        
        <button 
          disabled={loading} 
          className="w-full btn-brand rounded-lg px-6 py-3 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Iniciando sesión...
            </span>
          ) : (
            '🚀 Iniciar Sesión'
          )}
        </button>
        
        {error && (
          <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <p className="text-sm text-red-800 dark:text-red-200 flex items-center gap-2">
              ⚠️ {error}
            </p>
          </div>
        )}
      </form>
      
      {/* Security Notice */}
      <div className="mt-6 text-center">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          🔒 Conexión segura SSL · Sesión persistente de 30 días
        </p>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center px-4">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div 
          className="absolute left-1/4 top-20 h-96 w-96 rounded-full blur-3xl opacity-20 animate-pulse-subtle" 
          style={{ background: 'var(--msx-gradient)' }}
        />
        <div 
          className="absolute right-1/4 bottom-20 h-80 w-80 rounded-full blur-3xl opacity-15 animate-pulse-subtle" 
          style={{ background: 'var(--msx-gradient)', animationDelay: '1s' }}
        />
      </div>
      
      <Suspense fallback={
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Cargando panel de acceso…
        </div>
      }>
        <div className="w-full max-w-md">
          <LoginInner />
          
          {/* Footer */}
          <div className="mt-6 text-center animate-fadeIn">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} MSX International · Todos los derechos reservados
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Portal IT v2.0 · Powered by Next.js
            </p>
          </div>
        </div>
      </Suspense>
    </div>
  )
}

