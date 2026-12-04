# hexrut OS — Build 03.0

> **QUIETLY, IN MY OWN WAY**  
> Just an ordinary human. Moving quietly. Growing silently.

hexrut OS is a personal, browser-based desktop environment built around a dark, premium workspace. It brings a personal profile, projects and experience, everyday tools, community features, and a hardware-themed system dashboard together in one interface.

The design follows a desktop operating-system layout rather than a conventional landing page: a top status bar, a left workspace rail, a central dashboard, floating application windows, a bottom dock, and a dedicated hardware profile panel.

---

## 1. Desktop design and layout

The home screen is arranged into five main areas.

### Top status bar

The top bar remains visible above the workspace and contains:

- **hexrut OS identity** — processor-style brand mark and product name.
- **Personal Space** — identifies the current workspace.
- **System Online indicator** — visual status badge in the top-right area.
- **Live clock and date** — follows the visitor's local browser time and date.
- **Account shortcut** — opens the secure Admin Login application.

The System Online badge is part of the interface. It should not be interpreted as proof that the visitor's physical computer or a production server has passed a hardware health check.

### Left workspace rail

The navigation rail is divided into two groups.

| Group | Entry | Purpose |
|---|---|---|
| Workspace | Applications | Opens the Application Library. The launcher can also be opened with Ctrl + K or Cmd + K. |
| Workspace | Guestbook | Opens the visitor message area. |
| System | System Monitor | Opens the system dashboard. The LIVE label identifies the monitor entry in the interface. |
| System | Settings | Opens the workspace settings area. |

A user card at the bottom of the rail displays the HEXRUT USER identity and the Personal workspace label.

### Central home dashboard

The main area begins with a wide welcome panel. Its left side presents the personal introduction:

**Just an ordinary human. Moving quietly. Growing silently.**

“No need for attention. No need to be extraordinary. Just a simple person with ideas, dreams and a journey of his own — learning, creating and moving forward, one step at a time.”

The right side of this welcome panel contains the compact Server Monitor and Thermals & Cooling overview.

Below the welcome panel is the **Quick Access** section. It displays eight application cards for frequently used modules, followed by two wider shortcut cards:

- **Guestbook** — opens the visitor message area.
- **System telemetry** — opens the detailed Server Monitor.

The **View all** action opens the full Application Library.

### Hardware Profile panel

A fixed panel on the right side of the desktop presents the nine-component hardware reference. Each component has an icon, a component name, its model or capacity, and a short description.

This is a configured hardware profile for the workspace. It is not automatically discovered from the visitor's computer.

### Bottom dock and footer

The dock provides a central Application Library launcher, shortcuts for opened applications, and a Settings shortcut. Application windows can be restored from the dock after minimization.

The footer identifies the product as **hexrut OS · Personal Digital Environment · Build 03.0** and links to the Privacy Notice.

---

## 2. Server Monitor and system overview

The Server Monitor is presented in two forms: a compact overview on the home dashboard and a larger application window.

### Compact home overview

The compact panel includes:

- **System Overview** heading and Server Monitor title.
- Personal PC identity: **INI ADALAH PC CAP AYAM**.
- Personal Hardware Setup label.
- System Online status indicator.
- Four performance cards:
  - CPU Load
  - RAM Load
  - GPU Load
  - SSD Usage
- CPU Load History bar graph, labelled as a recent 30-second trend.
- **Thermals & Cooling** readings:
  - CPU package temperature
  - GPU core / hotspot temperature
  - GPU VRAM usage
  - Case / radiator fan speed
  - AIO pump speed
  - Network download / upload rate
  - Telemetry engine status

The values visible in a screenshot are examples from that moment, not fixed specifications or guaranteed readings.

### Full Server Monitor window

The larger monitor view expands the dashboard with:

- Hardware Profile containing all nine configured components.
- CPU, RAM, GPU and SSD metric cards.
- CPU activity history chart.
- Environment readings for CPU and GPU temperatures, VRAM, fan speed, AIO pump speed and network traffic.
- Request count, response time and uptime fields.

### Important telemetry limitation

**The current telemetry is simulated UI data.** Values are generated and updated by the browser-side telemetry context for presentation. They are not currently read from Windows, Linux, the motherboard, GPU drivers, storage devices, a router, or a remote server monitoring agent.

The LIVE GRAPH and changing numbers demonstrate the intended dashboard presentation. They must not be used as real hardware diagnostics, server monitoring, temperature alerts, or uptime evidence. A real telemetry source would need to be connected separately.

---

## 3. Hardware Profile — nine configured components

The dashboard's Hardware Profile uses the following reference configuration:

| Component | Configured specification | Additional detail |
|---|---|---|
| Processor | AMD Ryzen 5 7500F | Desktop processor |
| GPU | NVIDIA GeForce RTX 5080 | 16 GB graphics memory |
| Cooler | ID-COOLING FX360 LCD ARGB-BLK | LCD display · ARGB · Black |
| Motherboard | GIGABYTE X870 Gaming X WiFi 7 | AMD X870 · Wi-Fi 7 |
| RAM | G.SKILL Trident Z5 RGB (Black) | 32 GB DDR5 · 6000 MHz |
| SSD | 4.5 TB · 3 Drives | 500 GB M.2 NVMe SSD · 2 × ZHITAI Ti600 Gen4 2 TB |
| Power Supply | ANTEC GSK850 | 850 W · 80+ Gold |
| Casing | ANTEC C6 Curve ARGB | 3 × ARGB fans |
| OS | Windows 11 / Debian / Ubuntu | Multi-OS setup |

The same hardware reference is used by the right-side Hardware Profile panel and the full Server Monitor window. Update the central hardware profile source when the configured PC parts change.

---

## 4. Application Library

The desktop currently registers the following application modules.

| Application | Group | Description and current behaviour |
|---|---|---|
| **My Profile** | Portfolio | Personal introduction, public alias, interests and core focus areas. The displayed identity can use a public alias while keeping a private name obscured. |
| **Experience** | Portfolio | A seven-chapter personal learning timeline, covering the journey from 2011 to the present, with coding, gaming, practical tools and responsible security learning themes. |
| **Contact** | Portfolio | Contact entry point with email and GitHub areas. Add the intended public contact details before publishing the site. |
| **File Explorer** | Personal | Navigates the workspace's sample folder catalogue with breadcrumbs and current-folder search. File entries are listings only: opening, previewing and accessing files on the visitor's real computer are disabled. |
| **Notes** | Personal | An editable scratchpad for quick ideas and reminders. Notes are held in the open application state only and are not currently saved to persistent storage. |
| **Gallery** | Personal | Displays image entries configured through the site's media list. Images are referenced by URL; direct file upload and cloud object storage are not connected. |
| **Music Player** | Personal | hexrut Radio provides direct-play Malaysian radio streams, station selection, language filtering, play/pause and volume control. Playback depends on the selected external stream and the visitor's network connection. |
| **Calendar** | Personal | Displays a calendar month view. It is currently a visual calendar rather than a synchronised calendar or persistent event manager. |
| **Guestbook** | Community | Visitors can submit a name and message. Submissions are stored as pending and only appear publicly after Admin approval. |
| **Visitor Logs** | Admin | Provides an administrative view of recorded visits when database storage and visitor logging are configured. |
| **Server Monitor** | System | Opens the detailed hardware-themed dashboard and environment readings. Current telemetry values are simulated. |
| **Settings** | System | Opens the workspace settings and system status area. |
| **Admin Login** | Admin | Opens the secure administrator sign-in flow for private workspace management. |

The first eight modules appear as Quick Access cards on the home screen. Guestbook and System telemetry are also available as wider shortcut cards beneath them. Other modules are available from the Application Library.

### Application window controls

Applications open inside movable desktop windows. The window manager supports:

- Open and focus an application.
- Drag a window by its title bar.
- Resize a window.
- Maximize and restore a window.
- Minimize a window to the dock.
- Restore a minimized application from the dock.
- Close a window without closing the other open applications.

Use **Ctrl + K** or **Cmd + K** to open or close the Application Library. Press **Esc** to dismiss the launcher.

---

## 5. Profile, content and administration

The private Admin area is separate from the public desktop.

After successful sign-in, the administrator workspace provides:

- **Guestbook moderation** — review pending submissions and approve or reject messages; remove entries when needed.
- **Visitor activity** — review stored visitor records and clear the log.
- **Profile / Theme content** — manage supported profile, theme and media-list content through the site's content editor.

The public Profile and Gallery areas read the configured site content. Gallery items use externally hosted image URLs. The current implementation does not provide direct image uploads.

### Admin authentication

Admin authentication is handled on the server. It uses environment-configured credentials, a password hash, and a signed HttpOnly session cookie. The session lifetime is eight hours.

Do not put administrator credentials, password hashes, signing secrets, database passwords or API keys in client-side code or commit them to the repository.

---

## 6. Database and stored data

PostgreSQL is used for persistent application data. When a valid DATABASE_URL is available, the application creates the required tables automatically when the database is first accessed.

| Table | Purpose |
|---|---|
| hexrut_guestbook | Guestbook names, messages, moderation status and submission timestamps. |
| hexrut_visitor_logs | Visitor identifier, IP address, browser user-agent, device category, country when supplied by the hosting platform, page path, referrer and timestamp. |
| hexrut_site_content | JSON content used by supported profile, theme and media settings. |

### Guestbook workflow

1. A visitor submits a name and message.
2. The submission is saved with **pending** status.
3. Pending content is not shown in the public Guestbook.
4. An administrator reviews the entry and approves or rejects it.
5. Only approved entries are returned for public display.

### Visitor log retention and privacy

When visitor logging is enabled and database storage is configured, the server can record basic visit information for site operations and traffic review. Visitor records are restricted to the administrator area and are automatically removed after 90 days. An administrator can also clear the stored visitor log manually.

Visitor IP addresses and related visit information are personal data. Publish the Privacy Notice, explain the purpose of collection, restrict database access, and review the privacy requirements that apply to the site before enabling logging publicly.

---

## 7. Technology stack

| Technology | Role |
|---|---|
| Next.js 15 | Application framework and server routes |
| React 19 | Interface components and client-side interactions |
| TypeScript | Application types and source code |
| Custom CSS | Desktop layout, gradients, panels, windows, responsive styling and visual states |
| Tailwind CSS | Available styling dependency and project configuration |
| Lucide React | Interface icons |
| PostgreSQL | Persistent Guestbook, visitor and site-content storage |
| Node.js | Development and server runtime |

---

## 8. Requirements

- Node.js 20 or newer.
- npm.
- PostgreSQL for persistent Guestbook, visitor logs and site content.
- Environment variables for Admin authentication.

The desktop can be explored without a configured database, but database-backed features will remain unavailable until PostgreSQL is connected.

---

## 9. Run locally

Clone the repository and install dependencies:

    git clone https://github.com/zapapakos/hexrut.git
    cd hexrut
    npm install

Create a local environment file named **.env.local** in the project root. Do not commit this file.

Example configuration:

    DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
    HEXRUT_ADMIN_USERNAME=your-admin-username
    HEXRUT_ADMIN_PASSWORD_HASH=generated-salt-and-hash
    HEXRUT_SESSION_SECRET=your-long-random-secret

Generate an Admin password hash. Use a password of at least 12 characters:

    node scripts/hash-admin-password.mjs 'your-long-unique-password'

Copy the generated HEXRUT_ADMIN_PASSWORD_HASH value into .env.local.

Generate a session signing secret:

    node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"

Copy the generated value into HEXRUT_SESSION_SECRET.

Start the development server:

    npm run dev

Open the local URL shown by Next.js, normally http://localhost:3000.

For a production build check:

    npm run build

When environment variables are changed in GitHub Codespaces or another hosting environment, restart the development server or deployment so the new values are loaded.

---

## 10. Routes and API

### Page routes

| Route | Purpose |
|---|---|
| / | Public hexrut OS desktop |
| /admin/login | Secure Admin sign-in |
| /admin | Authenticated administration workspace |
| /privacy | Visitor Privacy Notice |

### API routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET, POST | /api/guestbook | Read approved public entries and submit a new pending message. |
| POST | /api/visitor | Record a page visit when storage is configured. |
| POST | /api/admin/login | Verify Admin credentials and create a session. |
| GET | /api/admin/session | Check the current Admin session. |
| POST | /api/admin/logout | End the Admin session. |
| GET, PATCH, DELETE | /api/admin/guestbook | Review, moderate and remove Guestbook entries. |
| GET, DELETE | /api/admin/visitors | Read and clear visitor records. |
| GET, PUT | /api/admin/content | Read and update supported site content as an administrator. |
| GET | /api/site-content | Read supported public site content. |

Administrative API routes require a valid Admin session.

---

## 11. Privacy and security notes

- Keep .env.local out of Git. The repository ignore rules exclude local environment files.
- Use a unique, strong Admin password and a long random session secret.
- Keep DATABASE_URL and all credentials on the server only.
- Do not store passwords, API keys, private keys or recovery codes in Notes, Gallery entries, sample files or public site content.
- Visitor logging stores personal data when enabled. Keep the Privacy Notice accessible and limit access to visitor records.
- Visitor log retention is configured for 90 days.
- Admin login and Guestbook submission rate limits are currently process-local. A multi-instance production deployment should use a shared rate-limit store such as Redis.
- The Server Monitor is a visual telemetry simulation, not a security or hardware diagnostic tool.
- The File Explorer is a sample workspace catalogue. It does not expose the visitor's local file system.

---

## 12. Main source locations

| Path | Responsibility |
|---|---|
| src/components/desktop/Desktop.tsx | Desktop shell, top bar, navigation rail, welcome dashboard, Quick Access, dock and window manager. |
| src/components/desktop/AppContent.tsx | Application Library content and application views. |
| src/components/desktop/ServerMonitorWidget.tsx | Hardware Profile panel on the desktop. |
| src/components/desktop/TelemetryContext.tsx | Browser-side simulated telemetry state and updates. |
| src/components/desktop/hardwareProfile.ts | Single reference list for the nine configured hardware components. |
| src/app/hexrut-v3.css | Main HEXRUT OS desktop styling. |
| src/lib/db.ts | PostgreSQL connection and table initialization. |
| src/lib/admin-auth.ts | Admin password verification and signed session handling. |
| src/app/api/ | Server API routes. |
| scripts/hash-admin-password.mjs | Generates a salted Admin password hash. |

---

## 13. Current implementation boundaries

The following distinctions are important when using or extending the project:

- **Not a replacement operating system:** hexrut OS is a web application that presents a desktop-style interface in a browser.
- **No real hardware sensor connection yet:** Server Monitor values are generated for the interface.
- **Hardware Profile is configured data:** the listed PC components are not detected automatically.
- **File Explorer is a catalogue:** folders can be browsed and searched, but file opening and local computer access are disabled.
- **Notes are temporary:** note contents are not currently saved to a database.
- **Gallery uses URLs:** direct uploads and object storage are not connected.
- **Calendar is a visual month view:** calendar provider sync and persistent events are not implemented.
- **Radio uses external streams:** availability depends on the stream provider and network connection.

These limits are documented so the interface is not mistaken for functionality that has not yet been connected.

---

## 14. Branch and release status

The screenshot-aligned Build 03.0 desktop rebuild is developed on the **feat/hexrut-os-desktop-rebuild** branch. Pull Request [#2](https://github.com/zapapakos/hexrut/pull/2) targets **main**.

This README describes the Build 03.0 desktop design and its current implementation boundaries. Until Pull Request #2 is merged, the source code on **main** may still represent the earlier project stage.

The VirusTotal URL Scanner integration was cancelled and is not part of the current HEXRUT OS feature set.


---

## 15. Cloudflare Workers deployment

The Build 03.0 branch is prepared to run on **Cloudflare Workers** using the OpenNext adapter for the existing Next.js 15 application.

### Cloudflare configuration included

- `wrangler.jsonc` — Worker name, entry point, compatibility settings, static asset binding and observability.
- `open-next.config.ts` — OpenNext Cloudflare adapter configuration.
- `@opennextjs/cloudflare` — adapts the Next.js build for the Workers runtime.
- `wrangler` — Cloudflare development, preview and deployment CLI.
- `cf:build`, `cf:preview`, `cf:deploy`, `cf:upload` and `cf:typegen` package scripts.
- GitHub Actions runs both the standard Next.js build and the OpenNext Cloudflare build.

The Worker name in the Cloudflare dashboard must match the Wrangler configuration: **server**. The `workers.dev` URL will use this Worker name.

### Import the GitHub repository in Cloudflare

1. Open **Workers & Pages** in the Cloudflare dashboard.
2. Select **Create application**, then choose the GitHub repository import option.
3. Connect or authorise the GitHub account if requested.
4. Select repository `zapapakos/hexrut`.
5. Select branch `feat/hexrut-os-desktop-rebuild` for the initial deployment. Do not select `main` while the Build 03.0 changes remain on the feature branch.
6. Set the Worker name to `server` if Cloudflare asks for a project name.
7. Use the project root directory.
8. Set the build command to:

       npx @opennextjs/cloudflare build

9. Set the deploy command to:

       npx @opennextjs/cloudflare deploy

10. Save and deploy. Cloudflare should build the branch and provide a `workers.dev` address when deployment succeeds.

### Runtime settings still required

The first deployment can be used to check whether the HEXRUT desktop itself loads. Database-backed and authenticated functions need their runtime settings before they can work:

- `HEXRUT_ADMIN_USERNAME`
- `HEXRUT_ADMIN_PASSWORD_HASH`
- `HEXRUT_SESSION_SECRET`
- A PostgreSQL connection through Cloudflare Hyperdrive (or another supported database integration).

Do not commit these values to GitHub. Add credentials as Cloudflare Worker secrets or environment variables in the Worker settings.

**Admin Login:** without the three Admin secrets, the login API intentionally responds with a configuration error (HTTP 503).

**Guestbook:** without a reachable PostgreSQL database, reading and submitting messages will return a storage/database error. Guestbook entries require persistent storage; the moderation flow itself remains pending → approved/rejected.

### PostgreSQL and Hyperdrive

The current application data layer is PostgreSQL using `pg`. Cloudflare Hyperdrive supports node-postgres, but its documented minimum driver version is `pg@8.16.3`; the Cloudflare-ready branch uses that minimum. A Hyperdrive resource and its Worker binding still need to be created and connected before Guestbook and Admin data operations can be tested successfully.

### Local Cloudflare commands

Run these commands from the repository root after installing dependencies:

    npm install
    npm run cf:build
    npm run cf:preview

Deploy directly from an authenticated local environment only when intended:

    npm run cf:deploy

Workers Builds is the recommended route for Git-based deployments because Cloudflare can build and deploy every push to the selected branch.

### Deployment troubleshooting

- **Worker name mismatch:** confirm Cloudflare Worker name and `wrangler.jsonc` both use `server`.
- **Build command error:** confirm dependencies install and the Build command is `npx @opennextjs/cloudflare build`.
- **Deploy command error:** confirm the Deploy command is `npx @opennextjs/cloudflare deploy`.
- **Admin login returns 503:** add all three Admin secrets and redeploy/retry the request.
- **Guestbook returns 503:** configure PostgreSQL and Cloudflare Hyperdrive, then connect the Hyperdrive binding before testing the database routes.
- **Blank page or 404:** check the Worker deployment logs and confirm the generated entry point is `.open-next/worker.js`.

The first Cloudflare deployment is intended as a deployment smoke test. Authentication, persistent Guestbook storage, visitor logs and admin content editing must each be tested again after their required secrets and database bindings are connected.
