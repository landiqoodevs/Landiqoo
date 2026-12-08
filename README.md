# Landiqoo website

Static HTML, CSS and vanilla JavaScript. No build step. Works on GitHub Pages at https://landiqoodevs.github.io/Landiqoo/ .

## Files
| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/main.js` | The public website |
| `js/config.js` | Connection settings shared with the dashboard repository (`Landiqoodashboard`) |
| `handoff.html`, `js/handoff-view.js` | The private page a client opens from your delivery email |
| `assets/` | Logo and portfolio artwork |

The admin dashboard and the Appwrite setup live in the separate `Landiqoodashboard` repository.

## How the website and dashboard connect
1. In the dashboard you tick **Show on the Landiqoo website** for a project. Only its public fields are published.
2. **Our Work** loads those projects. If the backend is not set up or is unreachable, the built-in list is shown (Drisha, Studio Kaju, Compact Media, BaGGistrie, Sanjana).
3. Delivery emails link clients to `handoff.html` on this site.

Until `js/config.js` is filled in (same values in both repositories), the website simply shows its built-in list.

## Two settings to fill in (top of `js/main.js`)
- `WHATSAPP_NUMBER`: currently `919521284037`. The contact form opens WhatsApp to this number with the visitor's details filled in; the visitor must press Send. (A website cannot deliver WhatsApp messages by itself.) If you also set `WEB3FORMS_KEY`, the form emails instead.
- `WEB3FORMS_KEY`: free key from web3forms.com. Until set, the form says it is not connected and points visitors to email/WhatsApp.

## Placeholders
- Studio Kaju and Compact Media show neutral placeholder text with no live link. Add real descriptions and links (in the dashboard, or in `js/main.js`).
- `DRISHA_URL`, `BAGG_URL`, `SANJ_URL` in `js/main.js`: live links.

## Morning / night theme
The site is light from 06:00 to 17:59 and dark from 18:00 to 05:59 by the visitor's own clock, and switches by itself if the page is open at the change. The sun/moon button in the header cycles Auto, Light and Dark and remembers the choice on that device. To move the switch times, edit `MORNING_HOUR` and `NIGHT_HOUR` at the bottom of `js/main.js` (and the matching `6` and `18` in the small script in `index.html`'s head).

## Card images for Studio Kaju, Compact Media and every other project
In the dashboard (Landiqoodashboard repo), edit a project, paste its **Live website URL**, and a screenshot is fetched automatically for the card. Then either let the database publish it, or go to Settings > **Export portfolio.json** and put that file next to `index.html` in this repo. The site shows `portfolio.json` automatically. You can also set `STUDIO_KAJU_URL`, `STUDIO_KAJU_IMG`, `COMPACT_MEDIA_URL`, `COMPACT_MEDIA_IMG` at the top of `js/main.js`.

## Publish
```
git add .
git commit -m "Contact journey, data-driven portfolio, handoff page"
git push
```
