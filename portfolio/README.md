# Abhishek Pareta — AI/ML Engineer Portfolio

A fully responsive, dark-themed (with light mode) portfolio website generated
from the resume content provided. Built with plain **HTML, CSS, and
JavaScript** — no frameworks, no paid libraries, no build step.

## Folder structure

```
portfolio/
├── index.html              ← all page content & structure
├── css/
│   └── style.css           ← design system, layout, animations
├── js/
│   └── script.js           ← all interactivity
├── assets/
│   ├── images/             ← put your profile photo / project screenshots here
│   └── resume/
│       └── Abhishek_Pareta_Resume.pdf   ← your real resume (download button uses this)
└── README.md
```

## Design notes

- **Theme:** deep space-blue (`#0A0E1A`) base with an electric-violet
  (`#7C5CFF`) signature accent and a warm amber (`#FFB454`) secondary accent
  for achievements/creative content.
- **Type:** Space Grotesk (headings), Inter (body), JetBrains Mono (labels,
  data, eyebrows) — loaded from Google Fonts via CDN link in `index.html`.
- **Signature element:** the thin vertical "neural trace" line running down
  the left edge of the page, plus a canvas-drawn node graph in the hero —
  a nod to neural networks rather than generic floating particles.
- All animation respects `prefers-reduced-motion`.

## How to customize

Every section that's meant to be edited is marked with an HTML comment, e.g.:

```html
<!-- CHANGE YOUR NAME HERE -->
<!-- CHANGE PROFILE IMAGE HERE -->
<!-- CHANGE PROJECT DETAILS HERE -->
<!-- CHANGE CONTACT INFORMATION HERE -->
<!-- CHANGE SOCIAL LINKS HERE -->
```

Search `index.html` for the word `CHANGE` to jump straight to every editable
spot. The most common edits:

| What | Where |
|---|---|
| Name / title / intro | `<section class="hero">` in `index.html` |
| Profile photo | Replace the `#heroPhoto` placeholder div with an `<img>` tag pointing at `assets/images/your-photo.jpg` |
| Resume file | Drop your PDF in `assets/resume/` and update the `href` on the "Download Resume" button |
| Skills list / levels | `<section class="skills">` — each `.skill-card` has a `data-level="0-100"` that drives the bar fill |
| Projects | `<section class="projects">` — duplicate a `.project-card` block, update `data-category` to match a filter button, set real GitHub/demo links |
| Experience / Education | `<section class="experience">` and `<section class="education">` — duplicate a `.timeline-item` block |
| Certifications | `<section class="certifications">` — duplicate a `.cert-card` block |
| Achievements | `<section class="achievements">` — edit the `.achieve-list` items |
| Contact info & socials | `<section class="contact">` and the `<footer>` |
| Colors / fonts | top of `css/style.css`, inside the `:root { ... }` block |
| Typed hero roles | top of `js/script.js`, the `roles` array |

## Adding your profile photo

Replace this block in `index.html`:

```html
<div class="hero-photo-placeholder" id="heroPhoto">
  <svg ...>...</svg>
</div>
```

with:

```html
<img src="assets/images/profile.jpg" alt="Abhishek Pareta" class="hero-photo-placeholder" id="heroPhoto">
```

and add `object-fit: cover; width:100%; height:100%;` to `#heroPhoto` in
`style.css` if needed.

## Contact form

The form in the Contact section is **front-end only** — there is no backend
in this project. To make it actually send messages, pick one:

- **Formspree** (no backend code needed): sign up, get a form endpoint URL,
  set the `<form>`'s `action` to that URL and remove the JS `preventDefault`
  logic in `script.js`, or follow Formspree's fetch() example.
- **EmailJS**: include their JS SDK and call it inside the `submit` handler
  in `script.js` where the placeholder logic currently sits.
- **Your own backend**: replace the placeholder block in the `contactForm`
  submit handler in `script.js` with a `fetch()` call to your API.

## Local preview

No build tools needed. Either:

1. Double-click `index.html` to open it directly in a browser, or
2. Run a tiny local server from inside the `portfolio/` folder for the most
   accurate behavior (some browsers restrict local file fetches):
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

## Deploying for free

**GitHub Pages**
1. Push this folder to a GitHub repository.
2. Go to Settings → Pages → set Source to your main branch, root folder.
3. Your site will be live at `https://<username>.github.io/<repo-name>/`.

**Netlify**
1. Go to [netlify.com](https://netlify.com), drag-and-drop the `portfolio`
   folder onto the dashboard.
2. Netlify deploys it instantly and gives you a live URL (custom domains
   supported on the free tier).

**Vercel**
1. Run `npx vercel` from inside the `portfolio` folder, or import the repo
   from the Vercel dashboard.
2. No configuration needed since this is a static site.

## Notes on storage

This project intentionally avoids `localStorage`/`sessionStorage` so it works
identically everywhere it's hosted. The dark/light toggle resets on reload —
if you want it to persist, add `localStorage.setItem('theme', ...)` /
`localStorage.getItem('theme')` calls in the `themeToggle` handler in
`script.js` once you're hosting this outside of a sandboxed preview.

---

Generated from the resume content of Abhishek Pareta. Replace placeholder
copy (live demo links, social URLs, profile photo) with your real details
before publishing.
