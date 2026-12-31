# Delta Group Ltd. Website

Responsive corporate portfolio website for Delta Group Ltd.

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

- Create a **Static Site** and connect this GitHub repository.
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

## Images

Company cover images are stored in `public/images/`. Each company has one image. The founder portrait is intentionally not fabricated; the leadership section uses a monogram until an approved portrait is supplied.

## Notes

Tailwind utility classes are loaded through the Tailwind CDN in `index.html`. Custom CSS is kept in `src/Home.jsx`, as requested.
