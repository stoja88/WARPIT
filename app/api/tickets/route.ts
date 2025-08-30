import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const TicketSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  requesterEmail: z.string().email(),
  priority: z.enum(['LOW','MEDIUM','HIGH','URGENT']).optional().default('MEDIUM')
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = TicketSchema.parse(body)
    const ticket = await prisma.ticket.create({
      data: {
        title: parsed.title,
        description: parsed.description,
        requesterEmail: parsed.requesterEmail,
        priority: parsed.priority as any,
      },
      select: { id: true },
    })
    return NextResponse.json(ticket, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Bad Request' }, { status: 400 })
  }
}

