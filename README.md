# HEXRUT OS — Phase 2.1 (Window Manager Fix)

This patch repairs the desktop window manager implementation.

## Apply the patch
1. Replace `src/components/desktop/Desktop.tsx` with the file in this package.
2. Copy the contents of `src/app/phase2-window-manager.css` to the **bottom** of `src/app/globals.css`.
3. Save all files.
4. Stop the dev server with `Ctrl+C`.
5. Run `npm run dev` and hard-refresh the browser with `Ctrl+Shift+R`.

No new npm packages are required.

## Retest
- Open My Profile, My Projects and Notes: all three should remain open.
- Drag each window by its title bar.
- Resize from the lower-right corner.
- Minimize an app; its icon appears in the dock. Click it to restore.
- Maximize and restore.
- Close one app without closing the others.

This patch only repairs window management. Application contents remain placeholders. Admin authentication and private data are not part of this phase.
