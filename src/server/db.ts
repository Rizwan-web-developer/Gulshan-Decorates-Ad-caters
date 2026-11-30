import { Pool, PoolConfig } from 'pg';

let pool: Pool | null = null;
let schemaInitialized = false;

function buildPoolConfig(): PoolConfig | null {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const dbHost = process.env.SUPABASE_DB_HOST?.trim();
  const dbPassword = process.env.SUPABASE_DB_PASSWORD?.trim();

  if (dbHost && dbPassword) {
    return {
      host: dbHost,
      port: Number(process.env.SUPABASE_DB_PORT || 5432),
      user: process.env.SUPABASE_DB_USER?.trim() || 'postgres',
      database: process.env.SUPABASE_DB_NAME?.trim() || 'postgres',
      password: dbPassword,
      ssl: { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 8000,
    };
  }

  if (databaseUrl) {
    // Support connection strings even if password contains special characters like $ or #
    const match = databaseUrl.match(
      /^postgres(?:ql)?:\/\/([^:]+):(.+)@([^:/]+)(?::(\d+))?\/([^?]+)(?:\?(.*))?$/
    );

    if (match) {
      const [, user, rawPassword, host, portStr, database] = match;
      let password = rawPassword;
      try {
        password = decodeURIComponent(rawPassword);
      } catch {
        password = rawPassword;
      }

      const isLocal = host === 'localhost' || host === '127.0.0.1';
      return {
        host,
        port: Number(portStr || 5432),
        user: decodeURIComponent(user),
        password,
        database,
        ssl: isLocal ? false : { rejectUnauthorized: false },
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 8000,
      };
    }

    return {
      connectionString: databaseUrl,
      ssl: { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 8000,
    };
  }

  return null;
}

export function isDbConfigured(): boolean {
  return buildPoolConfig() !== null;
}

export function getPool(): Pool | null {
  if (pool) return pool;
  const config = buildPoolConfig();
  if (!config) return null;
  pool = new Pool(config);
  return pool;
}

export async function ensureDatabaseSchema(): Promise<boolean> {
  const db = getPool();
  if (!db) return false;
  if (schemaInitialized) return true;

  await db.query(`
    CREATE TABLE IF NOT EXISTS event_enquiries (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      event_type TEXT NOT NULL,
      event_date TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      venue TEXT NOT NULL,
      decoration_requirements TEXT NOT NULL DEFAULT '',
      catering_requirements TEXT NOT NULL DEFAULT '',
      estimated_budget TEXT NOT NULL DEFAULT '',
      additional_message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS showcase_videos (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      duration_label TEXT NOT NULL DEFAULT 'YouTube Video',
      thumbnail TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      youtube_url TEXT NOT NULL,
      is_placeholder BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS admin_credentials (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  schemaInitialized = true;
  return true;
}

export async function checkDbConnection(): Promise<boolean> {
  try {
    const ready = await ensureDatabaseSchema();
    if (!ready) return false;
    const db = getPool();
    if (!db) return false;
    await db.query('SELECT 1');
    return true;
  } catch (err) {
    console.error('Database connection check failed:', err instanceof Error ? err.message : 'Unknown error');
    return false;
  }
}
