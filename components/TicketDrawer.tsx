"use client"

import { useState, useEffect } from 'react'
import { TicketRow } from './DataTable'
import { toast } from 'sonner'
import { Loader2, User, Calendar, AlertCircle, CheckCircle2 } from 'lucide-react'

export function TicketDrawer({ open, onClose, ticket, onUpdated }: { open: boolean, onClose: ()=>void, ticket: TicketRow | null, onUpdated: (t: Partial<TicketRow>)=>void }) {
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(false)
  const [notes, setNotes] = useState<{id:string, author:string, content:string, createdAt:string}[]>([])
  const [note, setNote] = useState('')
  const [agents, setAgents] = useState<{id:string, name:string, email:string, role:string}[]>([])

  const load = async () => {
    if (!ticket) return
    setLoading(true)
    try {
      const [nRes, aRes] = await Promise.all([
        fetch(`/api/tickets/${ticket.id}/notes`),
        fetch('/api/agents')
      ])
      if (nRes.ok) setNotes(await nRes.json())
      if (aRes.ok) setAgents(await aRes.json())
    } catch (e) {
      console.error('Error loading data:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (open && ticket) {
      setNotes([])
      setNote('')
      load()
    }
  }, [open, ticket?.id])

  if (!open || !ticket) return null

  const update = async (changes: Partial<TicketRow>) => {
    if (!ticket) return
    setSaving(true)
    try {
      const res = await fetch(`/api/tickets/${ticket.id}`, { 
        method: 'PATCH', 
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache'
        }, 
        body: JSON.stringify(changes) 
      })
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || `Error ${res.status}: ${res.statusText}`)
      }
      
      const result = await res.json()
      
      // Actualizar el ticket local con los cambios
      onUpdated(changes)
      toast.success('Ticket actualizado correctamente')
      
      // Recargar datos si es necesario
      if (changes.assignedToId !== undefined) {
        setTimeout(() => load(), 500)
      }
      
    } catch (e: any) {
      console.error('Error updating ticket:', e)
      toast.error(e.message || 'Error al actualizar el ticket')
    } finally {
      setSaving(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'text-red-600 bg-red-50 dark:bg-red-900/20'
      case 'HIGH': return 'text-orange-600 bg-orange-50 dark:bg-orange-900/20'
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
      default: return 'text-green-600 bg-green-50 dark:bg-green-900/20'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20'
      case 'IN_PROGRESS': return 'text-purple-600 bg-purple-50 dark:bg-purple-900/20'
      case 'RESOLVED': return 'text-green-600 bg-green-50 dark:bg-green-900/20'
      case 'CLOSED': return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20'
      default: return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20'
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose} />
      <aside role="dialog" aria-modal="true" className="relative z-50 ml-auto h-full w-full max-w-lg bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-700 overflow-y-auto animate-slideUp pointer-events-auto">
        <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Ticket #{ticket.id.slice(0,8)}</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-xs truncate">{ticket.title}</p>
            </div>
            <button onClick={onClose} className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              ✕
            </button>
          </div>
        </div>
        <div className="p-4 space-y-4">
          {loading && (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
              <span className="ml-2 text-sm text-slate-500">Cargando...</span>
            </div>
          )}
          
          {/* Información básica */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 space-y-2">
            <div className="flex items-start gap-2">
              <User className="w-4 h-4 mt-0.5 text-slate-400" />
              <div>
                <div className="text-xs text-slate-500">Solicitante</div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{ticket.requesterEmail}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 mt-0.5 text-slate-400" />
              <div>
                <div className="text-xs text-slate-500">Creado</div>
                <div className="text-sm text-slate-700 dark:text-slate-300">{new Date(ticket.createdAt).toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Estado y badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
              <CheckCircle2 className="w-3 h-3" />
              {ticket.status === 'OPEN' ? 'Abierto' : ticket.status === 'IN_PROGRESS' ? 'En progreso' : ticket.status === 'RESOLVED' ? 'Resuelto' : 'Cerrado'}
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
              <AlertCircle className="w-3 h-3" />
              {ticket.priority === 'URGENT' ? 'Urgente' : ticket.priority === 'HIGH' ? 'Alta' : ticket.priority === 'MEDIUM' ? 'Media' : 'Baja'}
            </span>
          </div>

          {/* Controles de edición */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Estado</label>
              <select 
                className="w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                value={ticket.status} 
                onChange={(e)=>update({ status: e.target.value as any })} 
                disabled={saving}
              >
                <option value="OPEN">Abierto</option>
                <option value="IN_PROGRESS">En progreso</option>
                <option value="RESOLVED">Resuelto</option>
                <option value="CLOSED">Cerrado</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Prioridad</label>
              <select 
                className="w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                value={ticket.priority} 
                onChange={(e)=>update({ priority: e.target.value as any })} 
                disabled={saving}
              >
                <option value="LOW">Baja</option>
                <option value="MEDIUM">Media</option>
                <option value="HIGH">Alta</option>
                <option value="URGENT">Urgente</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Asignado a</label>
            <select 
              className="w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              value={(ticket as any).assignedToId || ''} 
              onChange={(e)=>update({ assignedToId: e.target.value || null } as any)} 
              disabled={saving || loading}
            >
              <option value="">Sin asignar</option>
              {agents.map(a => (
                <option key={a.id} value={a.id}>{a.name || a.email} ({a.role})</option>
              ))}
            </select>
          </div>

          {/* Notas internas */}
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
            <h4 className="font-medium mb-3 text-slate-900 dark:text-slate-100">Notas internas</h4>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                </div>
              ) : notes.length === 0 ? (
                <div className="text-sm text-slate-500 text-center py-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  No hay notas aún
                </div>
              ) : (
                notes.map(n => (
                  <div key={n.id} className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(n.createdAt).toLocaleString()}</span>
                      <span>•</span>
                      <span className="font-medium">{n.author}</span>
                    </div>
                    <div className="text-sm text-slate-700 dark:text-slate-300">{n.content}</div>
                  </div>
                ))
              )}
            </div>
            
            {/* Formulario para añadir nota */}
            <div className="mt-3 flex gap-2">
              <input 
                className="flex-1 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                placeholder="Añadir nota interna..." 
                value={note} 
                onChange={e=>setNote(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && !saving && note.trim().length >= 2 && handleAddNote()}
              />
              <button 
                className="rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-600 text-white px-4 py-2 text-sm font-medium transition-colors flex items-center gap-1" 
                disabled={saving || note.trim().length < 2} 
                onClick={handleAddNote}
              >
                {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : '+'}
                {saving ? 'Guardando...' : 'Añadir'}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )

  async function handleAddNote() {
    if (!ticket || note.trim().length < 2) return
    setSaving(true)
    try {
      const res = await fetch(`/api/tickets/${ticket.id}/notes`, { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ content: note.trim() }) 
      })
      if (res.ok) {
        setNote('')
        await load()
        toast.success('Nota añadida')
      } else {
        throw new Error('Error al añadir nota')
      }
    } catch (e: any) {
      toast.error(e.message || 'Error al añadir nota')
    } finally { 
      setSaving(false) 
    }
  }
}
