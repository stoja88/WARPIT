import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import DashboardClient from '@/components/DashboardClient'
import { TicketRow } from '@/components/DataTable'
import { Role } from '@prisma/client'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    redirect('/admin/login?callbackUrl=/admin/dashboard')
  }

  const [tickets, counts, agents] = await Promise.all([
    prisma.ticket.findMany({ orderBy: { createdAt: 'desc' }, take: 300, include: { assignedTo: true } }),
    prisma.ticket.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.user.findMany({ where: { role: { in: [Role.ADMIN] } }, select: { id: true, name: true, email: true, role: true }, orderBy: { name: 'asc' } })
  ])
  const countBy = Object.fromEntries(counts.map(s => [s.status, s._count._all])) as Record<string, number>

  // Build status pie data
  const statusPie = [
    { name: 'Abiertos', value: countBy.OPEN || 0 },
    { name: 'En progreso', value: countBy.IN_PROGRESS || 0 },
    { name: 'Resueltos', value: countBy.RESOLVED || 0 },
    { name: 'Cerrados', value: countBy.CLOSED || 0 },
  ]

  // Tickets per day (last 14 days)
  const now = new Date()
  const days: { day: string, count: number }[] = []
  for (let i=13;i>=0;i--) {
    const d = new Date(now)
    d.setDate(now.getDate()-i)
    const key = d.toISOString().slice(0,10)
    const count = tickets.filter(t => t.createdAt.toISOString().slice(0,10) === key).length
    days.push({ day: key.slice(5), count })
  }

  const rows: TicketRow[] = tickets.map(t => ({
    id: t.id,
    title: t.title,
    requesterEmail: t.requesterEmail,
    status: t.status as any,
    priority: t.priority as any,
    createdAt: t.createdAt.toISOString(),
    assignedToId: t.assignedTo?.id || null,
  }) as any)

  // SLA stats
  const overdue = (tickets as any[]).filter((t: any) => t.dueAt && t.status !== 'RESOLVED' && t.status !== 'CLOSED' && new Date(t.dueAt) < new Date()).length
  const dueSoon = (tickets as any[]).filter((t: any) => t.dueAt && t.status !== 'RESOLVED' && t.status !== 'CLOSED' && ((new Date(t.dueAt).getTime() - Date.now())/3600000 <= 8) && new Date(t.dueAt) > new Date()).length

  return (
    <DashboardClient counts={countBy} statusPie={statusPie} perDay={days} rows={rows} agents={agents.map(a => ({ id: a.id, name: a.name ?? a.email, email: a.email, role: String(a.role) }))} sla={{ overdue, dueSoon }} />
  )
}

