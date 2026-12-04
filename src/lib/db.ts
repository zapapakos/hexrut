import { getCloudflareContext } from "@opennextjs/cloudflare";

type D1Row = Record<string, unknown>;

interface D1Result<T = D1Row> {
  results?: T[];
  meta?: { changes?: number };
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = D1Row>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatement;
}

export interface DatabaseResult<T = D1Row> {
  rows: T[];
  rowCount: number;
}

export interface HexrutDatabase {
  query<T = D1Row>(sql: string, params?: unknown[]): Promise<DatabaseResult<T>>;
}

/**
 * Returns the Cloudflare D1 binding named DB.
 * This is called only from dynamic server routes. Schema changes are managed
 * with versioned SQL files in /migrations, not on every incoming request.
 */
export async function ensureDatabase(): Promise<HexrutDatabase | null> {
  let d1: D1DatabaseLike | undefined;

  try {
    const context = getCloudflareContext();
    d1 = (context.env as unknown as { DB?: D1DatabaseLike }).DB;
  } catch {
    // The binding is only available inside a Cloudflare Worker request context.
    return null;
  }

  if (!d1) return null;

  return {
    async query<T = D1Row>(sql: string, params: unknown[] = []) {
      // Convert the existing parameter notation to SQLite's numbered bindings.
      // PostgreSQL JSONB casts are removed because D1 stores JSON as TEXT.
      const sqliteSql = sql
        .replace(/\$(\d+)/g, "?$1")
        .replace(/::jsonb\b/gi, "");

      const prepared = d1!.prepare(sqliteSql);
      const statement = params.length ? prepared.bind(...params) : prepared;
      const isRead = /^\s*(SELECT|WITH|PRAGMA)\b/i.test(sql);
      const returnsRows = isRead || /\bRETURNING\b/i.test(sql);

      if (returnsRows) {
        const result = await statement.all<T>();
        return {
          rows: result.results ?? [],
          rowCount: result.meta?.changes ?? result.results?.length ?? 0,
        };
      }

      const result = await statement.run();
      return {
        rows: [],
        rowCount: result.meta?.changes ?? 0,
      };
    },
  };
}
