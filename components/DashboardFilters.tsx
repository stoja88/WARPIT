"use client"

import { useEffect, useMemo, useState } from 'react'

export type Filters = {
  q: string
  status: string
  priority: string
  agent?: string
}

export function DashboardFilters({ onChange, agents }: { onChange: (f: Filters) => void, agents?: {id:string,name:string,email:string,role:string}[] }) {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('ALL')
  const [priority, setPriority] = useState('ALL')
  const [agent, setAgent] = useState('ALL')

  useEffect(() => {
    const f: Filters = { q, status, priority, agent }
    onChange(f)
  }, [q, status, priority, agent, onChange])

  return (
    <div className="flex flex-col md:flex-row gap-3">
      <input placeholder="Buscar..." className="w-full md:w-1/3 rounded-md border px-3 py-2" value={q} onChange={e=>setQ(e.target.value)} />
      <select className="rounded-md border px-3 py-2" value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="ALL">Todos (estado)</option>
        <option value="OPEN">Abiertos</option>
        <option value="IN_PROGRESS">En progreso</option>
        <option value="RESOLVED">Resueltos</option>
        <option value="CLOSED">Cerrados</option>
      </select>
      <select className="rounded-md border px-3 py-2" value={priority} onChange={e=>setPriority(e.target.value)}>
        <option value="ALL">Todas (prioridad)</option>
        <option value="LOW">Baja</option>
        <option value="MEDIUM">Media</option>
        <option value="HIGH">Alta</option>
        <option value="URGENT">Urgente</option>
      </select>
      <select className="rounded-md border px-3 py-2" value={agent} onChange={e=>setAgent(e.target.value)}>
        <option value="ALL">Todos (agente)</option>
        {agents?.map(a => (
          <option key={a.id} value={a.id}>{a.name || a.email}</option>
        ))}
      </select>
    </div>
  )
}
