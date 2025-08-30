import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const [counts, tickets, agents] = await Promise.all([
      prisma.ticket.groupBy({ by: ['status'], _count: { _all: true } }),
      prisma.ticket.findMany({ 
        orderBy: { createdAt: 'desc' }, 
        take: 200,
        select: {
          id: true,
          title: true,
          requesterEmail: true,
          status: true,
          priority: true,
          createdAt: true,
          assignedToId: true
        }
      }),
      prisma.user.findMany({ 
        where: { role: 'ADMIN' },
        select: { id: true, name: true, email: true, role: true }, 
        orderBy: { name: 'asc' } 
      })
    ])

    const countBy = Object.fromEntries(counts.map(s => [s.status, s._count._all])) as Record<string, number>

    function computeDueAt(priority: string, createdAt: Date) {
      const hours = priority === 'URGENT' ? 4 : priority === 'HIGH' ? 8 : priority === 'MEDIUM' ? 24 : 72
      const d = new Date(createdAt)
      d.setHours(d.getHours() + hours)
      return d
    }

    // SLA stats (derivado de createdAt + prioridad)
    const now = new Date()
    let overdue = 0
    let dueSoon = 0
    
    for (const t of tickets) {
      if (t.status === 'RESOLVED' || t.status === 'CLOSED') continue
      const due = computeDueAt(String(t.priority), t.createdAt)
      if (due < now) overdue++
      else if ((due.getTime() - now.getTime()) / 3600000 <= 8) dueSoon++
    }

    // Formatear fechas como ISO strings para evitar problemas de hidratación
    const rows = tickets.map(t => ({
      id: t.id,
      title: t.title,
      requesterEmail: t.requesterEmail,
      status: t.status,
      priority: t.priority,
      createdAt: t.createdAt.toISOString(),
      assignedToId: t.assignedToId,
    }))

    // Formatear agentes con nombres por defecto
    const formattedAgents = agents.map(agent => ({
      id: agent.id,
      name: agent.name || agent.email.split('@')[0],
      email: agent.email,
      role: agent.role
    }))

    return NextResponse.json({ 
      counts: countBy, 
      sla: { overdue, dueSoon }, 
      rows, 
      agents: formattedAgents,
      timestamp: now.toISOString()
    })
  } catch (error: any) {
    console.error('Error in dashboard summary:', error)
    return NextResponse.json({ 
      error: 'Error al obtener resumen del dashboard',
      message: error.message 
    }, { status: 500 })
  }
}
