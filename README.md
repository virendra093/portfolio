# Developer Portfolio (React + Vite + Tailwind CSS v4)

A data-driven portfolio for a Java backend developer. All content lives in `src/data/`, so you edit text and projects without touching components.

## Features

- Hero with typed terminal, About, Skills (honest levels), Projects with filter, **case-study page per project**
- **Java Internals Playground**: HashMap (real `String.hashCode` maths, collisions, resize), ArrayList growth, 4 sorting algorithms (code-split, lazy loaded)
- **Command palette** (`Ctrl/Cmd + K`), hidden **terminal** (press `~` or `` ` ``)
- **Recruiter mode** (button in navbar): compact, scannable view
- **"Let's Build Together" wizard** (3 steps, validation, success state) + **Idea Board** that pre-fills it
- Live GitHub stats (public API, graceful fallback), manual LeetCode stats
- 4 colour palettes + dark / light theme (saved, no flash), responsive, keyboard accessible, reduced-motion support
- SEO: meta, Open Graph, JSON-LD, sitemap, robots

## Colour palettes and animations

- **4 palettes** (Aurora, Sunset, Ocean, Royal) switchable from the palette button in the navbar, the command palette, or the terminal command `palette`. The choice is saved. Colours live in `src/index.css` (`html[data-palette="..."]` blocks). To add one: add a CSS block there and an entry in `src/data/palettes.js`. To change the default, set `DEFAULT_PALETTE` in `palettes.js` and the `data-palette` attribute in `index.html`.
- **Animations**: boot-sequence intro (once per session, set `showIntro: false` in `site.js` to disable), scroll progress bar, cursor glow, animated hero (rotating roles, floating chips, drifting blobs), tech marquee, 3D tilt on project cards, magnetic buttons, staggered reveals, animated skill bars, drawing timeline.
- All motion respects the visitor's "reduce motion" setting. Edit `site.roles` to change the rotating hero lines.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run lint
```

## Folder structure

```
src/
  data/           <- EDIT THESE: site.js, projects.js, skills.js, extras.js
  sections/       Hero, About, Skills, Projects, Learning, CodingStats,
                  Experience, BeyondCode, IdeaBoard, Contact (wizard)
  pages/          Home, ProjectDetail, NotFound
  components/     Navbar, Footer, ui primitives, CommandPalette, Terminal,
                  RecruiterView, icons
  playground/     HashMapViz, ArrayListViz, SortViz, Playground, javaHash
  hooks/          AppContext (theme, recruiter, palette, terminal), useGithubStats
  index.css       design tokens (colours/fonts) and base styles
public/           favicon, robots.txt, sitemap.xml, _redirects, resume.pdf (add)
```

## How to edit content

1. **`src/data/site.js`**: name, email, links, story, `githubUsername`, LeetCode numbers. Replace every `[BRACKET]`.
2. **`src/data/projects.js`**: one object per project. Set `status`, `live`, `repo`, and rewrite the text with your real challenges and learnings. Case-study pages are generated automatically.
3. **`src/data/skills.js`**: keep the levels honest (`strong` / `working` / `learning`).
4. **`src/data/extras.js`**: learning log, timeline, extracurriculars, idea board. Delete cards you cannot fill truthfully.
5. **Colours and fonts**: change the CSS variables at the top of `src/index.css`.
6. **SEO**: replace `[YOUR NAME]` and `[your-domain]` in `index.html`, `public/robots.txt`, `public/sitemap.xml`. Add `public/og-image.png` (1200x630).
7. Put your resume at `public/resume.pdf`.

## Contact form setup (free)

1. Get a free access key at https://web3forms.com (they email it to you).
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=your_key`.
3. Restart `npm run dev` and send a test message to yourself.

Without a key, the form falls back to opening the visitor's email app (`mailto:`), so it never fails silently. On Vercel/Netlify, add the same variable in the project's Environment Variables settings.

## Deploy

**Vercel (easiest)**
1. Push this folder to a GitHub repo.
2. vercel.com → New Project → import the repo. Framework: Vite (auto-detected).
3. Add `VITE_WEB3FORMS_KEY` under Environment Variables, then Deploy.
   `vercel.json` already rewrites all routes to `index.html` so `/projects/...` links work.

**Netlify**: same steps. `public/_redirects` handles routing.

**GitHub Pages** needs extra config (base path and a 404 redirect). Prefer Vercel or Netlify.

## Customisation checklist

- [ ] Replace all `[PLACEHOLDERS]` (search the project for `[`)
- [ ] Add `public/resume.pdf`
- [ ] Set `githubUsername`, social links, email
- [ ] Update LeetCode numbers only when real
- [ ] Finish at least one project, add its live link and repo, add screenshots
- [ ] Add a profile photo (optional) and `public/og-image.png`
- [ ] Set up the Web3Forms key and test the form
- [ ] Update domain in `index.html`, `robots.txt`, `sitemap.xml`
- [ ] Check on a phone, then run Lighthouse in Chrome DevTools
- [ ] Be ready to explain every file in an interview

## Content you must provide

Photo (optional), resume PDF, real project descriptions + screenshots/GIFs, your story (2-3 lines), extracurriculars, and social links. Nothing in this template is invented: if a section does not apply to you yet, delete it rather than pad it.
