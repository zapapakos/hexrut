import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var hexrutPgPool: Pool | undefined;
  var hexrutSchemaReady: Promise<void> | undefined;
}

export function getDbPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (!global.hexrutPgPool) {
    global.hexrutPgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 8000,
    });
  }
  return global.hexrutPgPool;
}

export async function ensureDatabase() {
  const pool = getDbPool();
  if (!pool) return null;
  if (!global.hexrutSchemaReady) {
    global.hexrutSchemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS hexrut_guestbook (
          id BIGSERIAL PRIMARY KEY,
          name VARCHAR(60) NOT NULL,
          message VARCHAR(500) NOT NULL,
          status VARCHAR(16) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS hexrut_guestbook_status_created_idx ON hexrut_guestbook(status, created_at DESC);
        CREATE TABLE IF NOT EXISTS hexrut_visitor_logs (
          id BIGSERIAL PRIMARY KEY,
          visitor_id VARCHAR(80) NOT NULL,
          ip_address VARCHAR(80) NOT NULL,
          user_agent TEXT NOT NULL DEFAULT '',
          device VARCHAR(32) NOT NULL DEFAULT 'Unknown',
          country VARCHAR(8),
          page_path VARCHAR(500) NOT NULL,
          referrer TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS hexrut_visitor_created_idx ON hexrut_visitor_logs(created_at DESC);
        CREATE INDEX IF NOT EXISTS hexrut_visitor_session_idx ON hexrut_visitor_logs(visitor_id, created_at DESC);
        CREATE TABLE IF NOT EXISTS hexrut_site_content (
          content_key VARCHAR(40) PRIMARY KEY,
          content_value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch(error => {
      global.hexrutSchemaReady = undefined;
      throw error;
    });
  }
  await global.hexrutSchemaReady;
  return pool;
}
