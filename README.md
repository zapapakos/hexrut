# HEXRUT OS — Window Manager Integration Fix

This branch normalizes the Phase 2.1 window manager stylesheet integration.

## Changes
- Loads `src/app/phase2-window-manager.css` once from `src/app/globals.css`.
- Removes the duplicate window-manager CSS block from `globals.css`.
- Keeps the close, minimize, and maximize/restore symbols visible in the red, yellow, and green traffic-light controls.
- Uses pointer capture for more reliable drag and resize interactions.
- Retains the existing multi-window implementation in `Desktop.tsx`.

## Run locally
```bash
npm install
npm run dev
```

## Verify
- Open My Profile, My Projects, and Notes at the same time.
- Drag windows by their title bars.
- Resize windows from the lower-right corner.
- Minimize an app and restore it from the dock.
- Maximize and restore a window.
- Close one window without affecting the others.

The app content remains placeholders in this branch. Admin authentication, guestbook moderation, visitor/IP logging, and server-monitor simulation are not implemented by this window-manager fix.
