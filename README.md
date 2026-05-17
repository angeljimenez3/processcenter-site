# The Processing Center — Website

Modern marketing site for **The Processing Center** (processcenter.net) — contract mortgage loan processing since 1995.

## Structure

```
site/
├── index.html                          # Home
├── the-processing-center/index.html    # About / Services / Team / Testimonials
├── loan-officer-experience/index.html  # LO software walkthrough
├── borrower-experience/index.html      # Borrower portal & videos
├── forms-and-references/index.html     # PDF forms
├── 404.html
├── robots.txt
├── sitemap.xml
├── vercel.json
├── css/styles.css                      # All styles
├── js/main.js                          # GSAP scroll animations
└── assets/logo.svg                     # Vector logo
```

## Local Preview

```bash
cd processcenter/site
python3 -m http.server 8080
# open http://localhost:8080
```

Or with any static file server (`npx serve`, `live-server`, etc.).

## Stack

- **Vanilla HTML5** — semantic, accessible
- **Vanilla CSS** — CSS custom properties, no framework
- **Vanilla JS + GSAP + ScrollTrigger** (loaded via CDN) — scroll animations, count-ups, parallax
- **Google Fonts** — Instrument Serif (display), Inter (body), DM Mono (numerals)

No build step. No dependencies to install. Drop and deploy.

## Design Tokens

| Token | Value | Use |
|---|---|---|
| `--cobalt` | `#002DB3` | Primary (heritage logo color) |
| `--cobalt-dark` | `#0A1F44` | Dark sections, footer |
| `--cobalt-ink` | `#061029` | Deepest surface, footer bg |
| `--cobalt-tint` | `#E6ECFF` | Soft section bg, callouts |
| `--amber` | `#FACC15` | Accent, CTAs |
| `--amber-deep` | `#B45309` | Accent text |
| `--cream` | `#FDFBF4` | Page bg |
| `--paper` | `#F6F4F0` | Alt section bg |
| `--ink` | `#0F172A` | Body text |
| `--ink-light` | `#475569` | Secondary text |

## Deploy

### Vercel (recommended)

```bash
cd processcenter/site
npx vercel
```

Or drag-and-drop the `site/` folder at vercel.com/new.

### Netlify

```bash
cd processcenter/site
npx netlify deploy --prod
```

Or drag-and-drop the `site/` folder at app.netlify.com/drop.

### Static hosting

Any static host works (Cloudflare Pages, GitHub Pages, S3+CloudFront). Upload everything under `site/`.

## Content Source

All copy, testimonials, team info, services, languages, and lender lists are sourced verbatim from the live processcenter.net site (scraped 2026-05-17). No fabricated content, pricing, or claims.

## Form Submission

The contact form at `/the-processing-center/#contact-us` posts to `#` (placeholder). Wire to a backend handler before launch — recommended options:

- [Formspark](https://formspark.io/) — simple POST endpoint
- [Tally](https://tally.so/) — visual form builder
- [Netlify Forms](https://www.netlify.com/products/forms/) — auto if deploying to Netlify
- [Formspree](https://formspree.io/) — email forwarding

Update the form `action` attribute in [`the-processing-center/index.html`](the-processing-center/index.html).

## Accessibility

- Skip-link to main content
- Keyboard-navigable nav with `aria-current`
- Min touch target 44×44px on all CTAs
- `prefers-reduced-motion` honored (animations disabled, content visible)
- Color contrast verified ≥ 4.5:1 on body text, ≥ 3:1 on large text and UI

## Performance

- No build step / no JS framework
- GSAP loaded `defer` via CDN
- Google Fonts with `display=swap`
- All images use SVG / data-URI where possible
- Animations use `transform` + `opacity` only (GPU-accelerated)

## License

Copyright © The Processing Center.
