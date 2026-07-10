# AGENTS.md

## Cursor Cloud specific instructions

Box24 is a **zero-dependency static website** (plain HTML5, CSS, vanilla JS). There is no package manager, no build step, and no backend/database.

- **No install/build needed.** There are no lockfiles or dependencies to install; the update script is effectively a no-op (only `python3` is required, and it's preinstalled).
- **Run it (dev):** serve the repo root with a static file server and open the pages in a browser:
  ```bash
  python3 -m http.server 8000
  ```
  Then visit `http://localhost:8000/index.html`. Any static file server works; opening files via `file://` also mostly works but a server is preferred.
- **Pages:** `index.html` (landing), `trainingsplan.html` (schedule with random times, "Neue Zeiten" button), `ausruestung.html` (equipment checklist with progress bar). All interactivity lives in `js/script.js`; all styling in `css/style.css`.
- **No tests, no linter, no CI configured** in the repo. Verify changes by loading the affected page in a browser and exercising the relevant JS interaction.
