# Paweł Wielga - Portfolio & Blog

Personal portfolio and blog built with React 19, Vite, React Router, i18next, and react-helmet-async.

## Features

- **Portfolio**: Showcase of projects with categories and details
- **Blog**: Markdown-based blog with SEO optimization
- **Multi-language**: Polish (default) and English
- **Terminal / IDE design**: dark theme, .NET purple accent, JetBrains Mono
- **Responsive**: Mobile-friendly design
- **SEO optimized**: React Helmet integration for meta tags

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **i18next** - Internationalization
- **react-helmet-async** - SEO meta tags
- **Inline SVG icons** - no icon CDN
- **JetBrains Mono + Inter** - Typography

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview Build

```bash
npm run preview
```

## Deploy

The project is deployed on GitHub Pages. The build process automatically generates the sitemap.

- `main` → https://pawelwielga.dihor.pl
- `dev` → https://pawelwielga.dihor.pl/dev/ (preview, `noindex`)

## Project Structure

### Configuration

- `src/config/site.js` - Site URL, author information, contact e-mail and profile links
- `src/config/skills.json` - Skills data
- `src/config/timeline.json` - Timeline data

### Data

- `src/data/projects/` - Project cards data (JSON files)
- `src/data/projects/index.js` - Project data index
- `src/content/blog/` - Blog posts (markdown with meta.json)
- `src/content/projects/` - Project details (markdown with meta.json)

### Components

- `src/components/pages/` - Route pages (the only place that sets SEO meta)
- `src/components/sections/` - Home page sections
- `src/components/layout/` - Navbar, status-bar footer, helpers
- `src/components/ui/` - Small building blocks (icons, terminal window, headers)

### Styles

- `src/index.css` - Main styles with CSS variables

## Content Management

### Adding a Blog Post

1. Create a new folder in `src/content/blog/` with a slug name
2. Add `index.md` with the post content (markdown)
3. Add `meta.json` with post metadata (id, title, date, etc.)
4. Add thumbnail and other images in the same folder

### Adding a Project

1. Create a new JSON file in `src/data/projects/<group>/`
2. Add the project data following the existing structure (English fields + optional `pl` translation)
3. Add to `src/data/projects/index.js` to make it visible
4. Optional: add `src/content/projects/<id>/index.md` + `meta.json` for a details page

## SEO

- Meta tags are managed with react-helmet-async
- Sitemap is generated automatically during build
- Canonical URL is set to `https://pawelwielga.dihor.pl`

## License

MIT
