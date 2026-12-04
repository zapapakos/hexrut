# HEXRUT OS — Phase 2.2

A personal desktop-style web workspace built with Next.js, React, TypeScript and Tailwind CSS.

## Included in this phase

- Interactive File Explorer with folder navigation, search and list/grid view.
- Games directory samples with a realistic game structure: Binaries, Config, Controller, Settings, Data, Screenshots and Logs.
- Movies library with genre filters, poster-style cards, year/quality metadata and a selected-title information panel.
- Hacking & Cybersecurity defensive workspace with 12 subject folders, audit worksheets, report templates and read-only helper scripts.
- File preview and download for starter text, CSV, JSON, Python, Bash and PowerShell samples.
- My Journey timeline with nine chapters beginning in 2009 and continuing through 2026.
- Responsive sizing for narrower desktop and mobile screens.

## Run locally

1. Install dependencies with npm install.
2. Start the development server with npm run dev.
3. Open the local address shown by Next.js.
4. For a production check, run npm run build.

No additional packages were added for these app panels.

## Notes about the sample library

The Games folder entries are illustrative directory records, not actual installed game binaries. The Movies panel is a sample catalogue; no movie files or streaming links are bundled.

The Hacking & Cybersecurity area is designed for defensive learning and authorized system administration. Helper scripts are intended for local, read-only inventory and configuration review. Use them only on systems you own or have explicit permission to assess. Do not store passwords, API keys, private keys or recovery codes in the workspace.

## Main components

- src/components/desktop/Desktop.tsx
- src/components/desktop/FileExplorer.tsx
- src/components/desktop/JourneyPanel.tsx
- src/app/globals.css
