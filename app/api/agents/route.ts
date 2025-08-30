import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

import { Role } from '@prisma/client'

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      where: { role: { in: [Role.ADMIN] } },
      select: { id: true, name: true, email: true, role: true },
      orderBy: { name: 'asc' },
    })
    
    // Formatear para que sea compatible con el drawer
    const formattedUsers = users.map(user => ({
      id: user.id,
      name: user.name || user.email.split('@')[0],
      email: user.email,
      role: user.role
    }))
    
    return NextResponse.json(formattedUsers)
  } catch (error: any) {
    console.error('Error fetching agents:', error)
    return NextResponse.json({ error: 'Error al obtener agentes' }, { status: 500 })
  }
}

