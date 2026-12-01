import { config as loadEnv } from 'dotenv'
import { defineConfig, env } from '@prisma/config'

// Load project root .env so `env()` helper can resolve variables.
loadEnv({ path: '.env' })

export default defineConfig({
  datasource: {
    url: env('DATABASE_URL'),
  },
})
