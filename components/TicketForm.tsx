"use client"

import { useState } from 'react'

export default function TicketForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [email, setEmail] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, requesterEmail: email, priority }),
      })
      if (!res.ok) throw new Error('Error al crear el ticket')
      const data = await res.json()
      setSuccess(`Ticket creado con ID: ${data.id}`)
      setTitle('')
      setDescription('')
      setEmail('')
      setPriority('MEDIUM')
    } catch (err: any) {
      setError(err.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Título</label>
        <input className="mt-1 w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400" value={title} onChange={e=>setTitle(e.target.value)} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Descripción</label>
        <textarea className="mt-1 w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400" value={description} onChange={e=>setDescription(e.target.value)} rows={4} required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Email de contacto</label>
          <input type="email" className="mt-1 w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Prioridad</label>
          <select className="mt-1 w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100" value={priority} onChange={e=>setPriority(e.target.value)}>
            <option value="LOW">Baja</option>
            <option value="MEDIUM">Media</option>
            <option value="HIGH">Alta</option>
            <option value="URGENT">Urgente</option>
          </select>
        </div>
      </div>
      <button disabled={loading} className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
        {loading ? 'Creando...' : 'Crear ticket'}
      </button>
      {success && <p className="text-green-600 text-sm dark:text-green-400">{success}</p>}
      {error && <p className="text-red-600 text-sm dark:text-red-400">{error}</p>}
    </form>
  )
}

