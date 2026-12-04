-- HEXRUT OS initial Cloudflare D1 schema.
-- Guestbook, visitor records and administrator-managed public site content.

CREATE TABLE IF NOT EXISTS hexrut_guestbook (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 2 AND 60),
  message TEXT NOT NULL CHECK (length(message) BETWEEN 3 AND 500),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS hexrut_guestbook_status_created_idx
  ON hexrut_guestbook(status, created_at DESC);

CREATE TABLE IF NOT EXISTS hexrut_visitor_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id TEXT NOT NULL,
  ip_address TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',
  device TEXT NOT NULL DEFAULT 'Unknown',
  country TEXT,
  page_path TEXT NOT NULL,
  referrer TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS hexrut_visitor_created_idx
  ON hexrut_visitor_logs(created_at DESC);

CREATE INDEX IF NOT EXISTS hexrut_visitor_session_idx
  ON hexrut_visitor_logs(visitor_id, created_at DESC);

CREATE TABLE IF NOT EXISTS hexrut_site_content (
  content_key TEXT PRIMARY KEY,
  content_value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
