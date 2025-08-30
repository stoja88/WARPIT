"use client"

import { useMemo, useState, useEffect } from 'react'
import { useReactTable, getCoreRowModel, flexRender, createColumnHelper, getSortedRowModel, SortingState, getPaginationRowModel } from '@tanstack/react-table'
import { Filters } from './DashboardFilters'
import { toast } from 'sonner'

export type TicketRow = {
  id: string
  title: string
  requesterEmail: string
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  createdAt: string
  assignedToId?: string | null
}

type Agent = { id: string, name: string, email: string, role: string }

export function DataTable({ data, filters, onRowClick, agents = [] as Agent[] }: { data: TicketRow[], filters: Filters, onRowClick: (row: TicketRow)=>void, agents?: Agent[] }) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [rows, setRows] = useState<TicketRow[]>(data)

  // Sincronizar cuando llegan nuevos datos
  useEffect(() => {
    setRows(data)
  }, [data])

  const filtered = useMemo(() => {
    return rows.filter(t => {
      const matchQ = filters.q ? (t.title.toLowerCase().includes(filters.q.toLowerCase()) || t.requesterEmail.toLowerCase().includes(filters.q.toLowerCase())) : true
      const matchS = filters.status === 'ALL' ? true : t.status === filters.status
      const matchP = filters.priority === 'ALL' ? true : t.priority === filters.priority
      const matchA = !filters.agent || filters.agent === 'ALL' ? true : (t.assignedToId === filters.agent)
      return matchQ && matchS && matchP && matchA
    })
  }, [rows, filters])

  async function update(id: string, changes: Partial<TicketRow>) {
    try {
      const res = await fetch(`/api/tickets/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(changes) })
      if (!res.ok) throw new Error('No se pudo actualizar')
      setRows(prev => prev.map(r => r.id === id ? { ...r, ...changes } as TicketRow : r))
      toast.success('Actualizado')
    } catch (e: any) {
      toast.error(e.message || 'Error')
    }
  }
  async function remove(id: string) {
    if (!confirm('¿Eliminar este ticket? Esta acción no se puede deshacer.')) return
    try {
      const res = await fetch(`/api/tickets/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('No se pudo eliminar')
      setRows(prev => prev.filter(r => r.id !== id))
      toast.success('Eliminado')
    } catch (e: any) {
      toast.error(e.message || 'Error al eliminar')
    }
  }

  const col = createColumnHelper<TicketRow>()
  const getPriorityBadge = (priority: string) => {
    const colors = {
      'URGENT': 'bg-red-100 text-red-700 border-red-200',
      'HIGH': 'bg-orange-100 text-orange-700 border-orange-200',
      'MEDIUM': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'LOW': 'bg-green-100 text-green-700 border-green-200'
    }
    const labels = { 'URGENT': 'Urgente', 'HIGH': 'Alta', 'MEDIUM': 'Media', 'LOW': 'Baja' }
    return { color: colors[priority as keyof typeof colors], label: labels[priority as keyof typeof labels] }
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      'OPEN': 'bg-blue-100 text-blue-700 border-blue-200',
      'IN_PROGRESS': 'bg-purple-100 text-purple-700 border-purple-200',
      'RESOLVED': 'bg-green-100 text-green-700 border-green-200',
      'CLOSED': 'bg-gray-100 text-gray-700 border-gray-200'
    }
    const labels = { 'OPEN': 'Abierto', 'IN_PROGRESS': 'En progreso', 'RESOLVED': 'Resuelto', 'CLOSED': 'Cerrado' }
    return { color: colors[status as keyof typeof colors], label: labels[status as keyof typeof labels] }
  }

  const columns = useMemo(() => [
    col.accessor('id', { header: 'ID', cell: info => <span className="font-mono text-xs text-slate-500">{info.getValue().slice(0,8)}</span> }),
    col.accessor('title', { header: 'Título', cell: info => (
      <div className="min-w-0">
        <div className="max-w-[200px] lg:max-w-[300px] truncate font-medium text-slate-900 dark:text-slate-100" title={info.getValue()}>
          {info.getValue()}
        </div>
        <div className="text-xs text-slate-500 mt-1 hidden sm:block truncate">
          {info.row.original.requesterEmail}
        </div>
      </div>
    ) }),
    col.accessor('priority', { header: 'Prioridad', cell: info => {
      const badge = getPriorityBadge(info.row.original.priority)
      return (
        <div className="space-y-1">
          <div className="hidden lg:block">
            <select className="rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-xs"
              value={info.row.original.priority}
              onChange={(e)=>update(info.row.original.id, { priority: e.target.value as any })}
            >
              <option value="LOW">Baja</option>
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
              <option value="URGENT">Urgente</option>
            </select>
          </div>
          <div className="lg:hidden">
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${badge.color}`}>
              {badge.label}
            </span>
          </div>
        </div>
      )
    } }),
    col.accessor('status', { header: 'Estado', cell: info => {
      const badge = getStatusBadge(info.row.original.status)
      return (
        <div className="space-y-1">
          <div className="hidden lg:block">
            <select className="rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1 text-xs"
              value={info.row.original.status}
              onChange={(e)=>update(info.row.original.id, { status: e.target.value as any })}
            >
              <option value="OPEN">Abierto</option>
              <option value="IN_PROGRESS">En progreso</option>
              <option value="RESOLVED">Resuelto</option>
              <option value="CLOSED">Cerrado</option>
            </select>
          </div>
          <div className="lg:hidden">
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${badge.color}`}>
              {badge.label}
            </span>
          </div>
        </div>
      )
    } }),
    col.accessor('createdAt', { header: 'Creado', cell: info => (
      <div className="text-xs text-slate-500">
        <div className="whitespace-nowrap">{new Date(info.getValue()).toLocaleDateString()}</div>
        <div className="whitespace-nowrap hidden sm:block">{new Date(info.getValue()).toLocaleTimeString()}</div>
      </div>
    ) }),
    col.display({ id: 'actions', header: '', cell: info => (
      <div className="flex items-center gap-1">
        <button 
          className="rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 px-2 py-1 text-xs transition-colors" 
          onClick={()=>onRowClick(info.row.original)}
        >
          Ver
        </button>
        <button 
          className="rounded-lg border border-red-200 hover:bg-red-50 px-2 py-1 text-xs text-red-600 transition-colors hidden sm:block" 
          onClick={()=>remove(info.row.original.id)}
        >
          🗑
        </button>
      </div>
    ) })
  ], [agents])

  const table = useReactTable({
    data: filtered,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          {table.getHeaderGroups().map(hg => (
            <tr key={hg.id} className="border-b bg-slate-50 dark:bg-slate-900/40 text-left">
              {hg.headers.map(h => (
                <th key={h.id} className="p-2 select-none cursor-pointer" onClick={h.column.getToggleSortingHandler()}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="border-b hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="p-2 align-middle">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-end gap-2 py-2">
        <button className="px-3 py-1 rounded border" onClick={()=>table.previousPage()} disabled={!table.getCanPreviousPage()}>Prev</button>
        <span className="text-xs">Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}</span>
        <button className="px-3 py-1 rounded border" onClick={()=>table.nextPage()} disabled={!table.getCanNextPage()}>Next</button>
      </div>
    </div>
  )
}
