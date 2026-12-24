# Giocrisrai Godoy · Portfolio

**Live:** [giocrisrai.com](https://www.giocrisrai.com/)

[![Giocrisrai Godoy, AI Engineer: LLM agents and RAG in production, LLM security, forward-deployed delivery](public/images/og-image.png)](https://www.giocrisrai.com/)

Personal site of Giocrisrai Godoy Bonillo, AI Engineer (LLM security & assurance, AI agents,
computer vision for robotics, MLOps). One static page: projects, experience, education, contact
and a downloadable CV.

## Stack and quality

- [Astro 7](https://astro.build/) (static output) and [Tailwind CSS 4](https://tailwindcss.com/),
  with a self-hosted Inter variable font (no third-party requests).
- Lighthouse: 100 in performance, accessibility, best practices and SEO, on mobile and desktop.
- Security: a Content Security Policy that Astro generates with per-build hashes, plus HSTS,
  `X-Frame-Options`, `nosniff`, COOP, `Referrer-Policy` and `Permissions-Policy` (see `netlify.toml`).
- Hashed assets in `/_astro/` are cached for a year; structured data (`schema.org/Person`) and
  Open Graph metadata are included.

## Structure

```
src/pages/index.astro     the page, composed from the sections below
src/pages/es/index.astro  the same page in Spanish (/es/)
src/i18n/es.ts            Spanish copy, keyed by the English title of each item
src/components/           Header, Hero, ValueProp, Projects, Experience, Education, Contact, Footer
src/layouts/              base layout: metadata, Open Graph, JSON-LD, font preload
public/                   favicons, project thumbnails, Open Graph image and the CV (PDF)
```

## Development

Requires Node 24 and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm check      # internal links, CSP and English/Spanish parity of dist/ (also runs in CI)
pnpm preview
```

Adding an external script or embed means adding its origin to the CSP in `astro.config.mjs`.

## Deploy

Every push to `master` deploys to Netlify.

## Contact

- Email: contact@giocrisrai.com
- LinkedIn: [/in/giocrisrai](https://www.linkedin.com/in/giocrisrai/)
- GitHub: [@Giocrisrai](https://github.com/Giocrisrai)
