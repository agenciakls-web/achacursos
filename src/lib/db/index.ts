import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForDatabase = globalThis as typeof globalThis & { catalogPool?: Pool }

function getConnectionString() {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) return undefined

    try {
        const databaseUrl = new URL(connectionString)
        const sslMode = databaseUrl.searchParams.get('sslmode')
        if (sslMode && ['prefer', 'require', 'verify-ca'].includes(sslMode)) {
            databaseUrl.searchParams.set('sslmode', 'verify-full')
        }
        return databaseUrl.toString()
    } catch {
        return connectionString
    }
}

export const pool = globalForDatabase.catalogPool ?? new Pool({
    connectionString: getConnectionString(),
    max: 5,
})

if (process.env.NODE_ENV !== 'production') {
    globalForDatabase.catalogPool = pool
}

export const db = drizzle(pool, { schema })
