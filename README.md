# Ketan Thombare: portfolio

The source of [www.ketanthombare.in](https://www.ketanthombare.in), a one-page portfolio designed like an engineer's notebook.

Every page is prerendered to static HTML. There is no database or login. The only server code is `/api/postcard`, which emails the contact postcard once a provider is configured. React runs only where something is interactive: the postcard, the menu, the skills keyboard, the project cards, the lanyard, the dots and the copy button.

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

No environment variables are needed. Two optional ones turn on real sending for the contact postcard, described below.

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

## The contact postcard

Without configuration, the button says **Open email draft** and opens the visitor's own email app. With both variables below it says **Send postcard** and delivers through [Resend](https://resend.com). The choice is made at build time, so redeploy after changing them.

| Variable             | Value                                                                    |
| -------------------- | ------------------------------------------------------------------------ |
| `RESEND_API_KEY`     | A key with sending access only                                           |
| `CONTACT_EMAIL_FROM` | An address on a domain verified in Resend, `Portfolio <hello@example.com>` |

Set them in the Vercel project settings, or in `.env.local` for local testing. Never prefix them with `NEXT_PUBLIC_`. Messages go to the email address in `src/content/profile.ts`.

**Before turning it on**, add the rate limit in Vercel: Firewall → Configure → New Rule → if Request Path equals `/api/postcard`, then Rate Limit, fixed window, 10 minutes, 5 requests, counted by IP. The counter in `src/lib/rate-limit.ts` is per server instance, so it is only a second layer.

## Deploy

Hosted on Vercel, which builds from the `main` branch with its default settings. Vercel keeps preview deployments out of search results. Security headers are set in `next.config.ts`.

Visits are counted by Vercel Web Analytics (the `Analytics` component in `src/app/layout.tsx`), which uses no cookies. It must also be enabled in the Vercel dashboard, under Analytics, before a deployment records anything. In development it only logs to the console.

## After the first deploy

1. In Vercel, set `ketanthombare.in` to redirect permanently (308) to `www.ketanthombare.in`.
2. Verify the domain in Google Search Console, submit `/sitemap.xml` and request indexing of the home page.
3. Do the same in Bing Webmaster Tools.
4. Check the page in Google's Rich Results Test and a link preview in LinkedIn's Post Inspector.
5. Use the same website address on LinkedIn, GitHub and community profiles.
