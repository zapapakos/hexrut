-- Add Cloudflare IP geolocation details to visitor records.
-- Existing records remain valid; new requests populate these optional fields.
ALTER TABLE hexrut_visitor_logs ADD COLUMN city TEXT;
ALTER TABLE hexrut_visitor_logs ADD COLUMN region TEXT;
ALTER TABLE hexrut_visitor_logs ADD COLUMN region_code TEXT;
