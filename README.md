# Ketan Thombare: portfolio

The source of [www.ketanthombare.in](https://www.ketanthombare.in), a one-page portfolio designed like an engineer's notebook.

Every page is prerendered to static HTML. There is no database, API or login. React runs only where something is interactive: the menu, the skills keyboard, the project cards, the lanyard, the dots and the copy button.

**Stack:** Next.js 16 (App Router), React 19, TypeScript in strict mode, plain CSS. There are no other runtime dependencies.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm ci
npm run dev        # http://localhost:3000
```

| Script              | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Development server                   |
| `npm run build`     | Production build                     |
| `npm start`         | Serves the production build          |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | Route types, then the TypeScript check |

No environment variables are needed.

## Where things are

```text
public/                 Resume PDF, photo, screenshots, skill icons
src/
  app/                  Routes, metadata, fonts, robots, sitemap, llms.txt
    [section]/          /work, /experience, /skills and /contact
  content/              All text and links. Start here to update the site
  components/
    sections/           One server component per part of the page
    interactive/        Client components, kept small
    layout/  ui/        Header and shared pieces
  lib/                  Site address, structured data, small helpers
  styles/               One stylesheet per section; design tokens are in base.css
```

## Update the content

| To change                                    | Edit                                   |
| -------------------------------------------- | -------------------------------------- |
| Name, title, email, links, search description | `src/content/profile.ts`               |
| Projects and their diagrams                  | `src/content/projects.ts`              |
| Jobs, education, certificates                | `src/content/experience.ts`            |
| Skills and where they were used              | `src/content/skills.ts`                |
| Community work                               | `src/content/leadership.ts`            |
| Resume                                       | Replace `public/Ketan_Thombare_Resume.pdf` |

The page, structured data and `llms.txt` all read from these files. After a content change, also update `CONTENT_UPDATED` in `src/app/sitemap.ts`.

## Links to sections

Sections have real addresses (`/work`), never `#work`. Each address serves the home page opened at that section and names `/` as its canonical URL, so search engines index one page.

## Search and AI crawlers

- Titles and descriptions: `src/content/profile.ts` and `src/app/layout.tsx`
- Site address: `SITE_URL` in `src/lib/site.ts`
- Structured data: `src/lib/structured-data.ts`
- Crawler rules: `src/app/robots.ts`. Search, user-requested and training crawlers are listed separately. All are allowed; the file explains how to opt out of training.

## Deploy

Hosted on Vercel, which builds from the `main` branch with its default settings. Vercel keeps preview deployments out of search results. Security headers are set in `next.config.ts`.

Visits are counted by Vercel Web Analytics (the `Analytics` component in `src/app/layout.tsx`), which uses no cookies. It must also be enabled in the Vercel dashboard, under Analytics, before a deployment records anything. In development it only logs to the console.

## After the first deploy

1. In Vercel, set `ketanthombare.in` to redirect permanently (308) to `www.ketanthombare.in`.
2. Verify the domain in Google Search Console, submit `/sitemap.xml` and request indexing of the home page.
3. Do the same in Bing Webmaster Tools.
4. Check the page in Google's Rich Results Test and a link preview in LinkedIn's Post Inspector.
5. Use the same website address on LinkedIn, GitHub and community profiles.
