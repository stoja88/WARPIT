"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Hash, 
  User, 
  Clock, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  Play, 
  Lock,
  Loader2,
  Activity,
  ArrowUpDown
} from 'lucide-react'

type Ticket = {
  id: string
  title: string
  description: string
  requesterEmail: string
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  createdAt: string | Date
}

const statusConfig = {
  OPEN: { icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-400/10', label: 'Activo' },
  IN_PROGRESS: { icon: Play, color: 'text-amber-400', bg: 'bg-amber-400/10', label: 'Procesando' },
  RESOLVED: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10', label: 'Completado' },
  CLOSED: { icon: Lock, color: 'text-purple-400', bg: 'bg-purple-400/10', label: 'Archivado' }
}

const priorityConfig = {
  LOW: { color: 'text-slate-400', bg: 'bg-slate-400/10', label: 'Estándar' },
  MEDIUM: { color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'Medio' },
  HIGH: { color: 'text-orange-400', bg: 'bg-orange-400/10', label: 'Alto' },
  URGENT: { color: 'text-red-400', bg: 'bg-red-400/10', label: 'Crítico' }
}

export default function TicketTable({ initialTickets }: { initialTickets: Ticket[] }) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets)
  const [savingId, setSavingId] = useState<string | null>(null)

  const updateTicket = async (id: string, changes: Partial<Ticket>) => {
    setSavingId(id)
    try {
      const res = await fetch(`/api/tickets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes),
      })
      if (!res.ok) throw new Error('Error al actualizar')
      setTickets(prev => prev.map(t => t.id === id ? { ...t, ...changes } as Ticket : t))
    } catch (e) {
      alert('No se pudo actualizar el ticket')
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div className="tech-card p-0 overflow-hidden">
      {/* Header */}
      <div className="tech-glass px-6 py-4 border-b border-white/10">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Hash className="h-5 w-5 text-cyan-400" />
          Tickets Sistema Neural
          <span className="text-xs bg-cyan-400/20 text-cyan-400 px-2 py-1 rounded-full ml-2">
            {tickets.length}
          </span>
        </h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10 tech-glass">
              <th className="text-left p-4 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Hash className="h-3 w-3" />
                  ID Sistema
                </div>
              </th>
              <th className="text-left p-4 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Zap className="h-3 w-3" />
                  Ticket Neural
                </div>
              </th>
              <th className="text-left p-4 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <User className="h-3 w-3" />
                  Usuario
                </div>
              </th>
              <th className="text-left p-4 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3 w-3" />
                  Prioridad IA
                </div>
              </th>
              <th className="text-left p-4 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Activity className="h-3 w-3" />
                  Estado Neural
                </div>
              </th>
              <th className="text-left p-4 text-xs font-bold text-slate-300 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3" />
                  Timestamp
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {tickets.map((t, index) => {
                const StatusIcon = statusConfig[t.status].icon
                const PriorityIcon = t.priority === 'URGENT' ? AlertTriangle : ArrowUpDown
                
                return (
                  <motion.tr 
                    key={t.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-all duration-200 group"
                  >
                    <td className="p-4">
                      <div className="font-mono text-xs text-cyan-400 tech-text-glow">
                        {t.id.slice(0,8).toUpperCase()}
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {t.title}
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3 text-slate-400" />
                        <span className="text-sm text-slate-300">
                          {t.requesterEmail}
                        </span>
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="relative">
                        <select
                          value={t.priority}
                          onChange={(e)=>updateTicket(t.id, { priority: e.target.value as Ticket['priority'] })}
                          className={`tech-glass border border-white/20 rounded-lg px-3 py-2 text-sm font-medium ${priorityConfig[t.priority].color} ${priorityConfig[t.priority].bg} focus:border-cyan-400 focus:outline-none transition-all`}
                          disabled={savingId === t.id}
                        >
                          <option value="LOW" className="bg-slate-800 text-slate-400">Estándar</option>
                          <option value="MEDIUM" className="bg-slate-800 text-blue-400">Medio</option>
                          <option value="HIGH" className="bg-slate-800 text-orange-400">Alto</option>
                          <option value="URGENT" className="bg-slate-800 text-red-400">Crítico</option>
                        </select>
                        {savingId === t.id && (
                          <Loader2 className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-cyan-400" />
                        )}
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="relative">
                        <select
                          value={t.status}
                          onChange={(e)=>updateTicket(t.id, { status: e.target.value as Ticket['status'] })}
                          className={`tech-glass border border-white/20 rounded-lg px-3 py-2 text-sm font-medium ${statusConfig[t.status].color} ${statusConfig[t.status].bg} focus:border-cyan-400 focus:outline-none transition-all`}
                          disabled={savingId === t.id}
                        >
                          <option value="OPEN" className="bg-slate-800 text-cyan-400">Activo</option>
                          <option value="IN_PROGRESS" className="bg-slate-800 text-amber-400">Procesando</option>
                          <option value="RESOLVED" className="bg-slate-800 text-emerald-400">Completado</option>
                          <option value="CLOSED" className="bg-slate-800 text-purple-400">Archivado</option>
                        </select>
                        {savingId === t.id && (
                          <Loader2 className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-cyan-400" />
                        )}
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span className="text-xs font-mono text-slate-400">
                          {new Date(t.createdAt).toLocaleString('es-ES', {
                            day: '2-digit',
                            month: '2-digit', 
                            year: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
      
      {tickets.length === 0 && (
        <div className="text-center py-12">
          <Activity className="h-12 w-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-400 mb-2">Sistema Neural Inactivo</h3>
          <p className="text-sm text-slate-500">No hay tickets en el sistema</p>
        </div>
      )}
    </div>
  )
}

