import TicketForm from '@/components/TicketForm'

export default function NewTicketPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Crear nuevo ticket</h1>
      <p className="text-gray-600 dark:text-slate-300">Describe tu incidencia y nos pondremos en contacto contigo.</p>
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-white/5 p-6 shadow-sm backdrop-blur">
        <TicketForm />
      </div>
    </div>
  )
}

