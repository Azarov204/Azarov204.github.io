# Adam's Portfolio 🔭

Astrophotography-themed developer portfolio built with [Astro](https://astro.build) + React.

## Commands

| Command           | What it does                                |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Dev server at http://localhost:4321         |
| `npm run build`   | Production build into `dist/`               |
| `npm run preview` | Preview the production build                |
| `npm run check`   | Type-check the project                      |

## Editing content

**All content lives in `src/data/`.** You shouldn't need to touch components to update the site.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, tagline, bio, quick facts, email, social links, CV file, avatar, contact form key |
| `projects.ts` | GitHub projects |
| `skills.ts` | Technology groups and proficiency levels |
| `timeline.ts` | Education and career history |
| `gallery.ts` | Astrophotos + capture details (exposures, nights, temperatures, equipment) |
| `equipment.ts` | "The Gear" list shown under the gallery |

### Add a GitHub project
Add one line to `src/data/projects.ts`:
```ts
{ repo: "Azarov204/my-new-project" },
```
Description, language, topics, stars and homepage are fetched from GitHub at build time.
Any field you set yourself (`name`, `description`, `tags`, `demoUrl`, `image`, `featured`) overrides GitHub.
If GitHub is unreachable, the build still succeeds using your manual fields.

### Add an astrophoto
1. Put the image in `src/assets/gallery/` (full resolution is fine; it's optimized at build time).
2. Import it in `src/data/gallery.ts` and add an entry.
3. Fill in `acquisition`: list your sub-exposures in `exposures` (total integration is
   calculated automatically) and add one `sessions` entry per night.

Every visit shows a random gallery photo as the hero background (never the same one twice
in a row). Add `hero: false` to a photo to exclude it.

### Set up the contact form
1. Go to https://web3forms.com, enter the email address you want messages delivered to, and
   copy the access key they email you.
2. Paste it into `web3formsAccessKey` in `src/data/profile.ts`.

The key is safe to commit publicly; it can only send mail *to* you.

### Replace the CV
Overwrite `public/cv.pdf`.

### Change colours
Edit the tokens in `src/styles/theme.css`.

## Deploying to GitHub Pages

1. Create a repo named **`Azarov204.github.io`** on GitHub (this gives you https://azarov204.github.io).
   Any other repo name also works; it'll be served at `https://azarov204.github.io/<repo-name>/`.
2. Push this project to the `main` branch.
3. In the repo: **Settings → Pages → Source: GitHub Actions**.

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push, and rebuilds weekly to refresh GitHub stats.

## Structure

```
src/
├── data/         ← your content (edit these)
├── assets/       ← images processed by Astro (gallery photos)
├── components/   ← .astro sections + React islands (ProjectGrid, Gallery, Starfield)
├── layouts/      ← HTML shell, SEO/meta tags
├── lib/          ← GitHub fetcher, helpers, icons
├── styles/       ← theme tokens + global CSS
└── pages/        ← index.astro assembles the sections
public/           ← served as-is (cv.pdf, favicon, avatar, project screenshots)
```
