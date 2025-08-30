"use client"

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import useSWR from 'swr'
import { toast } from 'sonner'
import { DashboardCards } from '@/components/DashboardCards'
import { StatusPie, TicketsPerDay } from '@/components/Charts'
import { DashboardFilters, Filters } from '@/components/DashboardFilters'
import { DataTable, TicketRow } from '@/components/DataTable'
import { TicketDrawer } from '@/components/TicketDrawer'
import KanbanBoard from '@/components/KanbanBoard'
import GlassPanel from '@/components/GlassPanel'

export default function DashboardClient({ counts, statusPie, perDay, rows, agents, sla }: { counts: Record<string, number>, statusPie: {name:string,value:number}[], perDay: {day:string,count:number}[], rows: TicketRow[], agents: {id:string,name:string,email:string,role:string}[], sla: { overdue: number, dueSoon: number } }) {
const [filters, setFilters] = useState<Filters>({ q: '', status: 'ALL', priority: 'ALL', agent: 'ALL' })
  const [drawer, setDrawer] = useState<{ open: boolean, ticket: TicketRow | null }>({ open: false, ticket: null })
const [data, setData] = useState<TicketRow[]>(rows)
  const [view, setView] = useState<'table'|'kanban'>('table')
  const [auto, setAuto] = useState(true)

  const fetcher = (url: string) => fetch(url, { cache: 'no-store' }).then(r=>r.json())
  const { data: live, mutate } = useSWR(auto ? '/api/dashboard/summary' : null, fetcher, { refreshInterval: 5000 })

  // Notificaciones push para cambios
  useEffect(() => {
    if (!live?.rows) return
    
    // Asegurarse de que tenemos datos iniciales para comparar
    if (data.length === 0) {
      // Primera carga - solo actualizar sin notificaciones
      setData(live.rows.map((r: any) => ({
        ...r,
        createdAt: typeof r.createdAt === 'string' ? r.createdAt : new Date(r.createdAt).toISOString()
      })))
      return
    }
    
    // Detectar nuevos tickets
    const newTickets = live.rows.filter((newT: any) => 
      !data.some(existingT => existingT.id === newT.id)
    )
    
    // Detectar cambios de estado/prioridad
    const updatedTickets = live.rows.filter((newT: any) => {
      const existing = data.find(existingT => existingT.id === newT.id)
      return existing && (
        existing.status !== newT.status || 
        existing.priority !== newT.priority || 
        existing.assignedToId !== newT.assignedToId
      )
    })
    
    // Mostrar notificaciones solo si hay cambios reales
    if (newTickets.length > 0 || updatedTickets.length > 0) {
      newTickets.forEach((ticket: any) => {
        toast.info(`Nuevo ticket: ${ticket.title}`, {
          description: `De: ${ticket.requesterEmail}`,
          action: {
            label: 'Ver',
            onClick: () => setDrawer({ open: true, ticket: {
              ...ticket, 
              createdAt: typeof ticket.createdAt === 'string' ? ticket.createdAt : new Date(ticket.createdAt).toISOString()
            }})
          }
        })
      })
      
      updatedTickets.forEach((ticket: any) => {
        const existing = data.find(t => t.id === ticket.id)
        if (existing?.status !== ticket.status) {
          const statusText = ticket.status === 'RESOLVED' ? 'Resuelto' : 
                           ticket.status === 'CLOSED' ? 'Cerrado' : 
                           ticket.status === 'IN_PROGRESS' ? 'En progreso' : 'Abierto'
          toast.success(`Ticket ${ticket.id.slice(0,8)} cambió a: ${statusText}`)
        }
      })
    }
    
    // Actualizar datos
    setData(live.rows.map((r: any) => ({
      ...r,
      createdAt: typeof r.createdAt === 'string' ? r.createdAt : new Date(r.createdAt).toISOString()
    })))
  }, [live])

  const liveCounts = (live && live.counts) ? (live.counts as Record<string, number>) : counts
  const liveSla = (live && live.sla) ? (live.sla as { overdue: number, dueSoon: number }) : sla

  const onRowClick = (row: TicketRow) => setDrawer({ open: true, ticket: row })
  const onUpdated = (changes: Partial<TicketRow>) => {
    if (!drawer.ticket) return
    setData(prev => prev.map(t => t.id === drawer.ticket!.id ? { ...t, ...changes } as TicketRow : t))
    setDrawer(d => ({ ...d, ticket: d.ticket ? { ...d.ticket, ...changes } as TicketRow : d.ticket }))
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between animate-slideUp">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Dashboard
              <span className="brand-gradient block text-lg font-medium -mt-1">Centro de Control</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              🏢 Panel administrativo de soporte IT
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/tickets/new" 
            className="btn-brand px-4 py-2 rounded-lg font-medium text-sm shadow transition-all duration-200"
          >
            ✨ Nuevo ticket
          </Link>
          <Link 
            href="/" 
            className="text-sm px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 font-medium"
          >
            🏠 Ver portal
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 lg:grid-cols-4 animate-slideUp animate-delay-100">
        <div className="lg:col-span-3">
          <DashboardCards counts={liveCounts} />
        </div>
        <div className="msx-card p-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ background: 'var(--msx-gradient)' }}></div>
          <div className="relative z-10">
            <div className="text-2xl mb-2">📈</div>
            <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">SLA Status</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs">Vencidos</span>
                <span 
                  className="font-bold text-lg"
                  style={{ color: liveSla.overdue > 0 ? '#ef4444' : '#22c55e' }}
                >
                  {liveSla.overdue}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs">Vencen pronto</span>
                <span 
                  className="font-bold text-lg"
                  style={{ color: liveSla.dueSoon > 0 ? '#f59e0b' : '#22c55e' }}
                >
                  {liveSla.dueSoon}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {liveSla.overdue === 0 && liveSla.dueSoon === 0 ? '✅ Todo al día' : '⚠️ Revisar SLA'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassPanel className="p-4">
          <h2 className="font-medium mb-3 text-slate-900 dark:text-slate-100">Distribución por estado</h2>
          <StatusPie data={statusPie} />
        </GlassPanel>
        <GlassPanel className="p-4">
          <h2 className="font-medium mb-3 text-slate-900 dark:text-slate-100">Tickets por día (14d)</h2>
          <TicketsPerDay data={perDay} />
        </GlassPanel>
      </div>

      <GlassPanel className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-medium text-slate-900 dark:text-slate-100">Tickets</h2>
          <div className="flex items-center gap-2 text-xs">
            <Link href="/tickets/new" className="rounded bg-blue-600 hover:bg-blue-700 text-white px-3 py-1">Nuevo ticket</Link>
            <label className="inline-flex items-center gap-1"><input type="checkbox" checked={auto} onChange={(e)=>setAuto(e.target.checked)} /> Auto</label>
            <button className="rounded border px-2 py-1" onClick={()=>mutate()}>Refrescar</button>
          </div>
        </div>
          <div className="flex items-center justify-between gap-2">
          <DashboardFilters agents={agents} onChange={setFilters} />
          <div className="hidden md:flex items-center gap-1 flex-wrap">
            <button className="px-2 py-1 rounded-full border text-xs" onClick={()=>setFilters(f=>({ ...f, agent: 'ALL', status: 'ALL', priority: 'ALL' }))}>Todos</button>
            <button className="px-2 py-1 rounded-full border text-xs" onClick={()=>setFilters(f=>({ ...f, status: 'OPEN' }))}>Abiertos</button>
            <button className="px-2 py-1 rounded-full border text-xs text-red-600" onClick={()=>setFilters(f=>({ ...f, priority: 'URGENT' }))}>Urgente</button>
            <button className="px-2 py-1 rounded-full border text-xs" onClick={()=>setFilters(f=>({ ...f, agent: '' }))}>Sin asignar</button>
            <button className="px-2 py-1 rounded-full border text-xs text-amber-600" onClick={()=>setFilters(f=>({ ...f, status: 'IN_PROGRESS' }))}>En progreso</button>
            <button className="px-2 py-1 rounded-full border text-xs text-green-600" onClick={()=>setFilters(f=>({ ...f, status: 'RESOLVED' }))}>Resueltos</button>
          </div>
          <div className="flex items-center gap-2">
            <button className={`px-3 py-1 rounded-full border ${view==='table'?'bg-slate-100 dark:bg-slate-800':''}`} onClick={()=>setView('table')}>Tabla</button>
            <button className={`px-3 py-1 rounded-full border ${view==='kanban'?'bg-slate-100 dark:bg-slate-800':''}`} onClick={()=>setView('kanban')}>Kanban</button>
          </div>
        </div>
        {view==='table' ? (
          data.length > 0 ? (
            <DataTable data={data} filters={filters} onRowClick={onRowClick} agents={(live?.agents ?? agents) as any} />
          ) : (
            <div className="text-center text-sm text-slate-500 py-8">No hay tickets con los filtros actuales.</div>
          )
        ) : (
          <KanbanBoard tickets={data} filters={filters} onChange={setData} onOpen={onRowClick} />
        )}
      </GlassPanel>

      <TicketDrawer open={drawer.open} ticket={drawer.ticket} onClose={()=>setDrawer({ open: false, ticket: null })} onUpdated={onUpdated} />
    </div>
  )
}

