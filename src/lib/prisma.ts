import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import mariadb from 'mariadb'
import { config as loadEnv } from 'dotenv'

// Ensure .env is available in any Node context.
loadEnv()

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

function createPrismaClient() {
  const databaseUrl = process.env.DATABASE_URL ?? ''

  // Format expected by .env: mysql://user:password@host:port/db
  const url = new URL(databaseUrl)
  const user = url.username || 'root'
  const password = decodeURIComponent(url.password)
  const host = url.hostname
  const port = parseInt(url.port || '3306', 10)
  const database = url.pathname.replace(/^\//, '')

  const pool = mariadb.createPool({
    host,
    port,
    user,
    password,
    database,
    connectionLimit: 10,
  })

  const adapter = new PrismaMariaDb(pool)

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
