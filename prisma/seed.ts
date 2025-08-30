import { PrismaClient, Role } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@portalit.local'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin1234'
  const adminName = 'Administrador'

  const passwordHash = await bcrypt.hash(adminPassword, 10)

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: Role.ADMIN, name: adminName },
    create: { email: adminEmail, passwordHash, role: Role.ADMIN, name: adminName },
  })

  const kbCount = await prisma.knowledgeArticle.count()
  if (kbCount === 0) {
    await prisma.knowledgeArticle.createMany({
      data: [
        { title: 'Restablecer contraseña', content: 'Para restablecer tu contraseña, visita el portal y sigue las instrucciones...', tags: ['cuentas', 'contraseña'] },
        { title: 'VPN corporativa', content: 'Guía para conectarte a la VPN corporativa desde Windows y macOS...', tags: ['vpn', 'red'] },
        { title: 'Correo en móvil', content: 'Configura tu correo corporativo en iOS/Android con estas instrucciones...', tags: ['correo', 'móvil'] },
      ],
    })
  }

  console.log('Seed completado: Admin y artículos de KB listos.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

