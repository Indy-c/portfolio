# Min Maw Oo · Portfolio

A statically generated Next.js portfolio with React Three Fiber, GSAP and a local study practice simulator. Node.js 24 and npm were used for development. No accounts, API credentials or database are required.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal. If the production preview is running on port 3000, Next.js will suggest another port for development.

## Add your next project

In [content/projects.ts](content/projects.ts), copy this object inside the `projects` array, after the opening bracket. Replace the example content. Place it first for newest-first ordering. Keep the slug unique and stable so bookmarks continue to work.

```ts
{
  slug: "project-name",
  name: "Project Name",
  role: "Full-stack development",
  tech: ["React", "FastAPI", "PostgreSQL"],
  summary: "Describe who uses it and what they can do.",
  problem: "What made the problem worth solving?",
  contribution: "What did you personally build?",
  flow: [
    ["Browser", "Send request"],
    ["API", "Validate input"],
    ["PostgreSQL", "Save record"],
  ],
  decisions: [
    ["A technical decision", "What alternatives did you consider and why did you choose this?"],
  ],
},
```

- The homepage, case study at `/projects/project-name`, next-project links and sitemap use the same array. Changing the order keeps the technology links intact.
- Use two to four short steps in `flow`. Each decision has a heading and an explanation.
- To include a screenshot, put a 3:2 image in `public` and add `cover: { src: "/example.webp", alt: "Description of the screenshot" },` to the entry. Without an image, new projects get a typographic cover.
- Add `repo`, `demo` and `docs` as full public URLs when available. For testing notes, add `verification` and optionally a repository-relative `evidence` path beginning with a slash and its `evidenceLabel`. Omit private URLs and sensitive data. The content is public when deployed.
- To change which project a stack layer links to, update its `project` slug in [lib/portfolio.ts](lib/portfolio.ts). This file also controls the bio, availability, contact information and team experience.

## Check a release

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Playwright uses installed Chrome and starts the production server if port 3000 is free. Stop any previous preview before testing a new build. The suite checks keyboard and menu interactions, responsive layout, WebGL fallback, email copying, project links, the sitemap, contrast and quiz history. To use bundled Chromium instead, install it with `npx playwright install chromium` and set `PW_CHANNEL=chromium`.

The playground uses sample questions and responses in memory. Attempts last until reset, page reload or leaving the page. The artwork previews use sample data. The real StudyPilot service and source code are linked separately.

## Deploy to Vercel

1. Push this folder to your own Git repository when ready to publish.
2. Import that repository into Vercel and select Next.js with the default project root and `npm run build`.
3. Set `SITE_URL` to your final origin without a trailing slash when using a custom domain. Metadata, robots and sitemap otherwise use the Vercel production URL, falling back to `http://localhost:3000` locally.
4. Review a preview deployment, check project links and email, then publish to production. Future project updates take effect with the next deployment.
