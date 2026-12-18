# Illustrator & Animator Portfolio

A minimal, artwork-first multi-page portfolio built with plain HTML5, CSS3, and vanilla JavaScript (ES6+). Designed to work both by double-clicking `index.html` locally and as a static deployment on Netlify, Vercel, or GitHub Pages.

## Folder Structure

```text
/
├── index.html          # Work page (home) with filterable 24-project grid
├── project.html        # Reusable project detail template (?slug=...)
├── shop.html           # Shop page with 4-column product grid
├── about.html          # Bio, CV link, availability, contact, recognition
├── css/
│   └── style.css       # Design system tokens, layout, dark mode, lightbox
├── js/
│   ├── data.js         # Single source of truth (SITE, PROJECTS, PRODUCTS)
│   └── main.js         # Rendering, navigation, filters, lightbox, reveal
├── assets/
│   ├── images/         # Local artwork & portrait assets
│   └── cv/
│       └── cv.pdf      # Downloadable CV placeholder
├── sitemap.xml
├── robots.txt
└── README.md
```

## Running Locally

- **Quickest:** Double-click `index.html` to open it directly in any browser (`file://` works out of the box—no CORS/module issues).
- **Local dev server (optional):** Run `npx serve .` or `python -m http.server 8000` from the project root and visit `http://localhost:8000`.

## Editing Content (`js/data.js`)

All text, links, projects, and shop products live in `js/data.js`:

1. **Artist details (`SITE`)**: Update `name`, `email`, `college`, `location`, `availability`, `socials`, `cvUrl`, `portrait`, and `recognition`.
2. **Adding a project (`PROJECTS`)**:
   - Copy any object inside `PROJECTS`.
   - Set a unique `slug` (used in `project.html?slug=your-slug`).
   - Set `category` to `"animation"`, `"illustration"`, or `"design"`.
   - Set `thumbnail` to a local path (e.g. `"assets/images/my-thumb.jpg"`) or remote image URL.
   - Add blocks inside `media`:
     - `image`: `{ type: "image", src: "...", alt: "...", caption: "..." }`
     - `video`: `{ type: "video", src: "https://www.youtube-nocookie.com/embed/ID", alt: "..." }` or an `.mp4` path
     - `text`: `{ type: "text", content: "..." }`
     - `gallery`: `{ type: "gallery", columns: 2, items: [{ src: "...", alt: "..." }] }`
3. **Shop items (`PRODUCTS`)**: Add or remove entries in `PRODUCTS`, or set `PRODUCTS = []` to display the `"New things coming soon."` state.

## Customizing Colors & Fonts (`css/style.css`)

All visual tokens live in `:root` at the top of `css/style.css`:

- `--accent`: change `#ff6b4a` to any accent color.
- `--bg`, `--text`, `--muted`, `--line`: adjust light mode colors (and update the `@media (prefers-color-scheme: dark)` block right below for dark mode).
- `--font-body` / `--font-heading`: swap the Google Fonts `<link>` in each HTML `<head>` and update these CSS variables.

## Deploying

1. Update the `<link rel="canonical">` and `og:url` placeholders in the HTML files, plus `sitemap.xml` and `robots.txt`, to match your live domain.
2. **Netlify / Vercel:** Drag-and-drop the project folder into Netlify Drop or connect your Git repository with no build command and `.` as the publish directory.
3. **GitHub Pages:** Push the folder to a repository and enable Pages in **Settings → Pages → Deploy from a branch (`main` / root)**.
