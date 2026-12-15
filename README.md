# Ruta del Paisano: prototype

Static, bilingual (ES default / EN) prototype. No backend, no build step, no dependencies.

## Preview
- Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
- Publish: drag this folder into Netlify Drop, or push it to a GitHub repo and enable Pages (root folder).

## Structure
- `index.html`: markup for the five pages (hash routes: `#inicio`, `#descubre`, `#hospedaje`, `#mapa`, `#ruta`).
- `css/styles.css`: all styles (palette in `:root`).
- `js/app.js`: rendering, routing, language switch, map.
- `data/i18n.js`: all interface text, ES and EN. Every key must exist in both languages.
- `data/places.js`: places, route stops, church route. `ok:1` means the item appears in the project documents received ("Confirmado"); no `ok` means "Por verificar".

## Editing content
- Change copy only in `data/`. Do not publish prices, distances, statistics or business names until verified.
- Hotels, restaurants and contact details are placeholders on purpose.

## Known limits (next steps)
- All pages share one URL and the share-preview tags are generic; per-language static pages with real URLs come next.
- No `og:image` yet: add one when real photography exists.
- The route map is a schematic illustration, not to scale.
