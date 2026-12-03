# Lemayian Shadrach — Portfolio

Personal portfolio for Lemayian Shadrach: Kenyan MBChB student (University of Nairobi), BPharm student (Kabarak University), health innovator, community advocate and writer. Based in Narok County, Kenya.

## Folder structure

```
lemaa-porfolio/
├── assets/
│   ├── css/
│   │   └── styles.css       ← all styles, CSS custom properties
│   ├── images/              ← profile photo and media assets
│   └── js/
│       └── main.js          ← vanilla JS (component loader, nav)
├── components/
│   ├── header.html          ← site header (injected via JS)
│   └── footer.html          ← site footer (injected via JS)
├── public/
│   ├── index.html           ← Home
│   ├── about.html           ← About
│   ├── education.html       ← Education
│   ├── certifications.html  ← Certifications
│   └── contact.html         ← Contact
└── README.md
```

## How to run

### Option 1 — VS Code Live Server

1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).
2. Right-click `public/index.html` → **Open with Live Server**.

### Option 2 — Python HTTP server

```bash
# From the project root (lemaa-porfolio/)
python -m http.server 8000
```

Then open http://localhost:8000/public/index.html in your browser.

## Important

> **Do not open HTML files by double-clicking them.** The header and footer are loaded via `fetch()`, which requires a real HTTP server. Opening files directly from the file system (`file://` protocol) will block the fetch and the header and footer will not appear.
