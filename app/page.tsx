import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section with MSX Branding */}
      <section className="msx-glass rounded-2xl p-8 animate-slideUp">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Image 
                src="/msx.png" 
                alt="MSX International" 
                width={80} 
                height={80} 
                className="animate-pulse-subtle"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                MSX International
                <span className="brand-gradient block text-xl font-semibold mt-1">IT Support Portal</span>
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-lg">
                Portal corporativo para registrar incidencias, consultar la base de conocimiento y administrar el soporte técnico.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link 
              href="/tickets/new" 
              className="btn-brand rounded-lg px-6 py-3 font-medium text-center min-w-[150px]"
            >
              🎫 Crear ticket
            </Link>
            <Link 
              href="/kb" 
              className="rounded-lg border border-slate-300 dark:border-slate-600 px-6 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 font-medium text-center min-w-[150px]"
            >
              📚 Base de conocimiento
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="msx-card p-6 animate-slideUp animate-delay-100">
          <div className="text-4xl mb-4">🎫</div>
          <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            Registro de Tickets
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            Reporta problemas de hardware, software, accesos o redes de forma rápida y eficiente.
          </p>
          <Link 
            href="/tickets/new" 
            className="inline-flex items-center text-sm font-medium group"
            style={{ color: 'var(--msx-red)' }}
          >
            Crear un ticket
            <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="msx-card p-6 animate-slideUp animate-delay-200">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            Base de Conocimiento
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            Accede a guías rápidas, tutoriales y soluciones para incidencias frecuentes.
          </p>
          <Link 
            href="/kb" 
            className="inline-flex items-center text-sm font-medium group"
            style={{ color: 'var(--msx-red)' }}
          >
            Explorar KB
            <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="msx-card p-6 animate-slideUp animate-delay-300">
          <div className="text-4xl mb-4">👤</div>
          <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            Panel Administrativo
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            Gestiona tickets, métricas, usuarios y configuración del portal de soporte.
          </p>
          <Link 
            href="/admin/login" 
            className="inline-flex items-center text-sm font-medium group"
            style={{ color: 'var(--msx-red)' }}
          >
            Acceso admin
            <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="msx-glass rounded-2xl p-6 animate-fadeIn">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold brand-gradient">24/7</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Disponibilidad</div>
          </div>
          <div>
            <div className="text-2xl font-bold brand-gradient">&lt; 2h</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Tiempo respuesta</div>
          </div>
          <div>
            <div className="text-2xl font-bold brand-gradient">99.9%</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold brand-gradient">Global</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Soporte</div>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-slate-500 dark:text-slate-400 animate-fadeIn">
        <p>© {new Date().getFullYear()} MSX International · Todos los derechos reservados</p>
        <p className="mt-1">Portal de Soporte IT - Versión 2.0</p>
      </footer>
    </div>
  )
}

