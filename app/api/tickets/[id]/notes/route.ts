import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }
  try {
    const { id } = await params
    const notes = await prisma.ticketNote.findMany({
      where: { ticketId: id },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(notes)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }
  try {
    const { id } = await params
    const { content } = await req.json()
    if (!content || content.length < 2) return NextResponse.json({ error: 'Contenido requerido' }, { status: 400 })
    
    const note = await prisma.ticketNote.create({ 
      data: { 
        ticketId: id, 
        author: session.user?.email || 'admin', 
        content 
      } 
    })
    return NextResponse.json({ ok: true, note })
  } catch (e: any) {
    console.error('Error creating note:', e)
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}
