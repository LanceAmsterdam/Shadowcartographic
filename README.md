
# Shadow Cartography (Static v1)

A drop‑in static site you can upload to a **new GitHub repo** and deploy on **Vercel**. Mobile‑first, Harper/Wyman‑inspired.  
**Every entry links to its source.**

## Files
- `index.html` — landing
- `library.html` — master index (filters for category & language)
- `overlaps.html` — simple tag overlap view
- `search.html` — client‑side search
- `assets/css/styles.css` — theme + layout
- `assets/js/*` — page scripts
- `data/entries.json` — your database (you can paste a huge array here)
- `data/categories.json` — optional category list

## How to Deploy
1. Create a brand new repo on GitHub (no template).
2. Upload **all files/folders** from this ZIP into the repo root.
3. Commit. (If GitHub UI fails, use the Desktop app or drag‑and‑drop multiple files.)
4. On Vercel, **Add New → Project → Import from GitHub** → select the repo.
5. Framework preset: **Other** (static). Build command: none. Output directory: `/`.
6. Assign your domain (e.g., `shadowcartography.com`).

## How to Add Data
Open `data/entries.json` and paste an array of entries:

```json
[
  {
    "title": "Phoenix Lights",
    "url": "https://en.wikipedia.org/wiki/Phoenix_Lights",
    "desc": "Mass UFO sighting over Arizona, March 13, 1997.",
    "category": "UFO/UAP",
    "tags": ["ufo", "1997", "mass-sighting", "phoenix"],
    "lang": "EN",
    "date": "1997-03-13",
    "place": "Phoenix, AZ"
  }
]
```

### Minimal fields
- `title` (string)
- `url` (string)

### Optional fields
- `desc` (string), `category` (string), `tags` (string[]), `lang` (string like `EN`), `date` (string or year), `place` (string)

> ⚠️ If the list is **huge**, it still works (client‑side). For very large datasets, we can switch to pagination or a lightweight API later.

## CSV → JSON (later)
If you have a CSV, we can convert it to `entries.json`. For now, this build expects JSON only.

## Theming
Colors and vibes are defined in `assets/css/styles.css` using CSS variables. We kept it clean, bold, and geometric with an owl mark.


---

## Per-Entry Pages (new)
- Each item has its own page at `entry.html?id=YOUR_ID`.
- In `data/entries.json`, add `"id": "unique-slug"` to each entry (e.g., `phoenix-lights-1997`).
- The entry page shows title, metadata, description, a **link to the original source**, a simple **embedded media** block (YouTube/video or direct image), and **related items** based on shared tags.

### ID Tips
- Use lowercase and dashes: `topic-name-YYYY`.
- Must be unique per entry.

### Embeds supported (simple)
- YouTube links (`youtube.com` or `youtu.be`) are embedded automatically.
- Direct image URLs (`.png .jpg .jpeg .webp .gif`) show a preview.
- Everything else shows the source link (no embed).

