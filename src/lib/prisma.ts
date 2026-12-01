import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { config as loadEnv } from 'dotenv'

// Ensure .env is available in any Node context.
loadEnv()

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

function createPrismaClient() {
  const databaseUrl = process.env.DATABASE_URL ?? ''

  // PrismaMariaDb accepts a mariadb/MySQL connection URL string.
  const connectionUrl = databaseUrl
    .replace('mysql://', 'mariadb://')
    .replace(/:\/\/root@/, '://root:@') // mariadb URL expects root:password@

  const adapter = new PrismaMariaDb(connectionUrl)

  return new PrismaClient({
    adapter,
  })
}

export const prisma =
  globalForPrisma.prisma ??
  createPrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
