"use client"

import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'
import { Filters } from './DashboardFilters'
import { TicketRow } from './DataTable'

const COLUMNS: { key: TicketRow['status'], title: string }[] = [
  { key: 'OPEN', title: 'Abiertos' },
  { key: 'IN_PROGRESS', title: 'En progreso' },
  { key: 'RESOLVED', title: 'Resueltos' },
  { key: 'CLOSED', title: 'Cerrados' },
]

export default function KanbanBoard({ tickets, filters, onChange, onOpen }: { tickets: TicketRow[], filters: Filters, onChange: (t: TicketRow[])=>void, onOpen: (t: TicketRow)=>void }) {
  const filtered = tickets.filter(t => {
    const matchQ = filters.q ? (t.title.toLowerCase().includes(filters.q.toLowerCase()) || t.requesterEmail.toLowerCase().includes(filters.q.toLowerCase())) : true
    const matchS = filters.status === 'ALL' ? true : t.status === filters.status
    const matchP = filters.priority === 'ALL' ? true : t.priority === filters.priority
    const matchA = !filters.agent || filters.agent === 'ALL' ? true : (t.assignedToId === filters.agent)
    return matchQ && matchS && matchP && matchA
  })

  const byCol: Record<TicketRow['status'], TicketRow[]> = {
    OPEN: [], IN_PROGRESS: [], RESOLVED: [], CLOSED: []
  }
  filtered.forEach(t => byCol[t.status].push(t))

  const onDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result
    if (!destination) return
    const srcCol = source.droppableId as TicketRow['status']
    const destCol = destination.droppableId as TicketRow['status']
    if (srcCol === destCol) return
    const id = draggableId
    // optimistic update
    const next = tickets.map(t => t.id === id ? { ...t, status: destCol } : t)
    onChange(next)
    // persist
    await fetch(`/api/tickets/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: destCol }) })
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map(col => (
          <Droppable droppableId={col.key} key={col.key}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-3 min-h-[300px]">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{col.title}</h3>
                  <span className="text-xs text-slate-500">{byCol[col.key].length}</span>
                </div>
                <div className="space-y-2">
                  {byCol[col.key].map((t, idx) => (
                    <Draggable key={t.id} draggableId={t.id} index={idx}>
                      {(prov) => (
                        <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps} className="rounded border p-2 bg-white dark:bg-slate-800 cursor-grab active:cursor-grabbing" onClick={()=>onOpen(t)}>
                          <div className="font-medium text-sm truncate" title={t.title}>{t.title}</div>
                          <div className="text-xs text-slate-500">{t.requesterEmail}</div>
                          <div className="mt-1 text-xs"><span className="rounded bg-slate-100 dark:bg-slate-700 px-2 py-0.5">{t.priority}</span></div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  )
}

