# hexrut OS — Build 03.0

hexrut OS is a browser-based personal desktop environment built with Next.js, React and TypeScript.

## Implemented in this branch

- Premium dark desktop with electric blue, violet, cyan, emerald, amber and rose accents.
- Application Library, quick-access cards and workspace sidebar.
- Multi-window manager: open multiple apps, focus, drag, resize, maximize/restore, close and minimize.
- Minimized apps remain in the dock as clearly labelled **MINIMIZED** items and restore with one click.
- Red / yellow / green window controls with their symbols centered inside each circle.
- Server Monitor with changing **simulated visual values only**. It does not read physical or cloud hardware telemetry.
- Guestbook submissions are stored as pending and only approved entries appear publicly.
- Admin login uses server-side password verification and an HMAC-signed HttpOnly session cookie.
- Visitor page-view tracking stores IP address, visit time, page path, user-agent, device category, approximate country when supplied by the host, referrer and a session identifier.
- Visitor logs are admin-only, include IP, page, device, browser user-agent, country when supplied by the host, referrer and timestamp; 90-day retention cleanup and manual clearing are supported.\n- Admin can edit profile, theme and media URL lists through the secured content editor. Public profile and gallery panels read the saved settings.
- Public privacy notice at `/privacy`.

## Requirements

- Node.js 20+
- PostgreSQL database
- Admin credentials configured as environment variables

## Configure environment

Create a local `.env.local` file. Do not commit it.

1. Set `DATABASE_URL` to your PostgreSQL connection string.
2. Generate a password hash:

   ```bash
   node scripts/hash-admin-password.mjs 'a-long-unique-password'
   ```

   Copy the printed `HEXRUT_ADMIN_PASSWORD_HASH` value into `.env.local`.

3. Generate a signing secret:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
   ```

4. Add these values to `.env.local`:

   ```env
   DATABASE_URL=postgresql://...
   HEXRUT_ADMIN_USERNAME=your-admin-username
   HEXRUT_ADMIN_PASSWORD_HASH=salt:64-character-hash-value
   HEXRUT_SESSION_SECRET=long-random-secret
   ```

In GitHub Codespaces, these can be supplied through repository or Codespaces Secrets. Restart the dev server after changing environment values.

## Run

```bash
npm install
npm run dev
```

Open port 3000.

The database tables are created automatically by the API when `DATABASE_URL` is available. The application creates:

- `hexrut_guestbook`
- `hexrut_visitor_logs`\n- `hexrut_site_content`

## Routes

- `/` — public hexrut OS desktop
- `/admin/login` — administrator login
- `/admin` — authenticated guestbook moderation and visitor log viewer
- `/privacy` — visitor privacy notice

## API

- `POST /api/admin/login`, `GET /api/admin/session`, `POST /api/admin/logout`
- `GET /api/guestbook`, `POST /api/guestbook`
- `POST /api/visitor`
- `GET/PATCH/DELETE /api/admin/guestbook`
- `GET/DELETE /api/admin/visitors`

## Important implementation notes

- No admin username, password or signing secret is hard-coded.
- Rate limiting for admin login and public guestbook submissions is process-local; a multi-instance production deployment should move rate-limit counters to a shared store such as Redis.
- Visitor IP addresses are personal data. Keep the privacy notice visible, restrict database access, review applicable local privacy requirements, and configure a retention policy before publishing.
- The Server Monitor is explicitly a UI simulation. All CPU, memory, GPU, storage, temperature, network and request values are generated for presentation only.
- Content management uses JSON in Admin → Profile / Theme; media entries currently use externally hosted image URLs. Direct file uploads and cloud object storage are not connected yet.

## VirusTotal URL Scanner

The desktop includes a native URL Scanner panel inside the HEXRUT Application Library. It submits URLs from the server through VirusTotal API v3; the VirusTotal API key is never sent to the browser.

Configure `VIRUSTOTAL_API_KEY` as a server environment variable (or Codespaces Secret). Do not commit `.env.local` or a real API key. The scanner requires explicit user consent before a URL is submitted because VirusTotal states that submitted or queried indicators are added to its community dataset. Do not scan private, confidential, tokenised or personally identifiable URLs.

The VirusTotal Public API is for non-commercial use and is limited to 4 requests per minute and 500 requests per day. HEXRUT applies a lower in-process limit of 480 requests per day and a per-IP scan limit. For multi-instance production hosting, replace in-memory rate limiting with a shared store such as Redis. A completed result with zero detections is not a guarantee that a URL is safe.
