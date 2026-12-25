# BharatScience — Indian Scientists & Professors Portal

An editable, zero-dependency static web portal showcasing Indian scientists, professors, premier research institutions, awards, verified publication links, and science news.

## Features

- **Scientists & Professors Directory** (`professors.html`) — Search by name, institution, bio, or research area, and filter across institutions and departments with pagination.
- **Individual Profiles** (`professor-detail.html`) — Detailed biographies, research areas, awards & honours, key publications (with verified DOI links where available), education, and external links (Google Scholar, institutional page, ORCID).
- **23 Premier Indian Research Institutions** (`institutions.html`) — Covers IISc, TIFR, JNCASR, all 7 IISERs (Pune, Kolkata, Mohali, Bhopal, Thiruvananthapuram, Tirupati, Berhampur), NISER, UM-DAE CEBS, ISI, IMSc, 5 IITs (Bombay, Delhi, Madras, Kanpur, Kharagpur), HRI, RRI, IACS, and PRL.
- **Science News Feed** (`news.html`) — Filterable Indian science news with source attribution links and exact/month-level dates.
- **Editable Admin Panel** (`admin.html`) — Add, edit, or delete scientists and news articles directly in your browser using `localStorage` persistence, with JSON **Export**, **Import**, and **Reset to Default** controls.
- **Static & Zero-Build** — Pure HTML, CSS, and vanilla JavaScript. Runs locally or directly on GitHub Pages.

## Project Structure

```text
.
├── index.html              # Landing page with live stats, ticker & featured sections
├── professors.html         # Searchable & filterable directory
├── professor-detail.html   # Scientist profile view (?id=...)
├── institutions.html       # Filterable institutions grid
├── news.html               # Filterable science news feed
├── admin.html              # Client-side editor & JSON import/export
├── css/
│   └── style.css           # Dark glassmorphism design system
├── data/
│   ├── institutions.js     # 23 Indian research institutions
│   ├── professors.js       # Curated scientist & professor profiles
│   └── news.js             # Verified science news entries
└── js/
    ├── components.js       # Reusable escaped HTML components & helpers
    ├── app.js              # Routing, filtering, pagination & localStorage overlay
    └── admin.js            # Admin CRUD, import/export & toast notifications
```

## Running Locally

Open `index.html` in a browser, or serve it with Python:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing & Data Accuracy

Edits made via `admin.html` are stored locally in your browser's `localStorage`. To share updates across browsers or commit them back into this repository, click **Export All Data** in the **Import/Export** tab and update `data/professors.js` / `data/news.js`.

Only verified publication DOIs, awards, and source references are included by default—fields such as Google Scholar, ORCID, and additional papers are intentionally left blank rather than guessed so they can be populated accurately through the Admin Panel.

## Deploying on GitHub Pages

1. Open **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)`.
3. Save and visit the published URL.
