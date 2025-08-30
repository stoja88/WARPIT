import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { z } from 'zod'

const UpdateSchema = z.object({
  status: z.enum(['OPEN','IN_PROGRESS','RESOLVED','CLOSED']).optional(),
  priority: z.enum(['LOW','MEDIUM','HIGH','URGENT']).optional(),
  assignedToId: z.string().nullable().optional(),
})

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }
  try {
    const { id } = await params
    const body = await req.json()
    const parsed = UpdateSchema.parse(body)
    
    // Preparar datos para actualizar, incluyendo timestamp de la última actualización
    const updateData: any = { ...parsed, updatedAt: new Date() }
    
    // Si assignedToId es null string, convertir a null
    if (updateData.assignedToId === '') {
      updateData.assignedToId = null
    }
    
    const updated = await prisma.ticket.update({
      where: { id: id },
      data: updateData,
    })
    return NextResponse.json({ ok: true, ticket: updated })
  } catch (e: any) {
    console.error('Error updating ticket:', e)
    return NextResponse.json({ error: e.message ?? 'Error' }, { status: 400 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }
  try {
    const { id } = await params
    await prisma.ticket.delete({ where: { id: id } })
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    console.error('Error deleting ticket:', e)
    return NextResponse.json({ error: e.message ?? 'Error' }, { status: 400 })
  }
}

