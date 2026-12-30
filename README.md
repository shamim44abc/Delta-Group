# Delta Group Ltd. — Corporate Homepage

Responsive corporate homepage built with React, Vite, Tailwind CSS and Lucide React.

## Included
- Premium navy, blue and gold visual theme
- Responsive desktop and mobile navigation
- Hero banner with Delta Group Ltd. branding and founder attribution
- About / group overview and business-sector overview
- All 16 company cards with individual icons, categories and descriptions
- Client-side company search
- CEO & Founder section
- Clickable WhatsApp and email contact links
- Contact details and corporate footer

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```
The production output is generated in `dist/`.

## Deploy on Render
Create a **Static Site** and connect this GitHub repository.
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

## Main files
- `src/Home.jsx` — complete homepage and Tailwind utility classes
- `src/App.jsx` — renders the homepage
- `src/main.jsx` — React entry point
- `src/style.css` — Tailwind directives and global refinements
