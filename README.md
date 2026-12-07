# Landiqoo: website + admin dashboard

Static HTML, CSS and vanilla JavaScript. No build step. Works on GitHub Pages.

## What's here
| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/main.js` | The public website |
| `js/config.js` | **One settings file** for the website and the dashboard (Appwrite IDs, contact email) |
| `dashboard/` | Your private dashboard: overview, project tracker, guided delivery, settings/backup |
| `handoff.html` | The private page a client opens from your delivery email |
| `appwrite/functions/landiqoo-api/` | Secure server function: sends client emails, serves handoff pages |
| `appwrite/SETUP.md` | Step-by-step Appwrite setup (about 20 minutes) |

## How the pieces connect
1. In the dashboard you add a project and tick **Show on the Landiqoo website**. Only the public fields you type there (label, category, description, note, live link, order) are stored in a public "portfolio" collection. Notes, client names/emails and dates stay private.
2. The website's **Our Work** section loads that public collection. If the backend isn't set up or is unreachable, the built-in list is shown instead (Drisha, Studio Kaju, Compact Media, BaGGistrie, Sanjana).
3. **Deliver** walks you through: checklist, links for the client, a private handoff page, and the client email. Marking it delivered updates the dashboard's counts.

## Try it now (no setup)
Open `dashboard/index.html` through any local server (`npx serve .`, then visit `/dashboard/`). Until `js/config.js` is filled in, it runs in **Local demo mode**: data stays in your browser only, the handoff page works on this browser only, and automatic email is unavailable (you get an "Open in my email app" button instead).

## Go live
Follow `appwrite/SETUP.md`, then fill in `js/config.js`. Those steps and the email function were written without access to your Appwrite account and have not been tested against it. The code was tested against a simulated Appwrite server, so expect to fix small differences on first connection.

## Placeholders to replace
- **Studio Kaju and Compact Media** currently show neutral placeholder text ("A website designed and built by Landiqoo. Full project details will be added here."), no live link, no image. Fill them in from the dashboard, or edit them in `js/main.js` (`P` list). Add their live links and a real description.
- The five sample projects the demo dashboard starts with have placeholder statuses ("Review"). Set the real ones.
- WhatsApp number and Web3Forms key: see the top of `js/main.js`.
- `DRISHA_URL`, `BAGG_URL`, `SANJ_URL` in `js/main.js` (live links).

## Test checklist
1. Site: five cards in Our Work, each opens; nothing about an estate demo page.
2. Dashboard (demo mode): add a project, filter, search, edit, deliver one end to end, preview the handoff page, mark delivered, export a backup.
3. After connecting Appwrite: sign in, Settings > Test connection, tick "Show on website" on a project and reload the public site, then send a test delivery email to yourself and open the handoff link in a private window.

## Publish
```
git add .
git commit -m "Add dashboard, handoff page and data-driven portfolio"
git push
```
GitHub Pages serves the dashboard at `/dashboard/`. The dashboard is hidden from search engines (noindex) but is protected by your Appwrite login, not by its address.
