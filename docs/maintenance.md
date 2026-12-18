# Portfolio maintenance

## Project entries

[content/projects.ts](../content/projects.ts) supplies the homepage, case study pages, next-project links and sitemap. The array order determines display order. Each project needs a unique, lowercase slug with hyphens between words. Keeping that slug stable preserves existing links.

### Template

Copy this object into the `projects` array and replace the example data.

```ts
{
  slug: "project-name",
  name: "Project Name",
  role: "Full-stack development",
  tech: ["React", "FastAPI", "PostgreSQL"],
  summary: "Who the project serves and what it helps them do.",
  problem: "The specific challenge that motivated the work.",
  contribution: "The part I designed and implemented.",
  flow: [
    ["Browser", "Send request"],
    ["API", "Validate input"],
    ["PostgreSQL", "Save record"],
  ],
  decisions: [
    ["Design choice", "Why I chose this approach and what trade-offs I considered."],
  ],
},
```

### Optional fields

- **Cover image** — Place a 3:2 image in `public` and add `cover: { src: "/example.webp", alt: "Description of the screenshot" }`. New entries without an image use a typographic cover.
- **Links** — Use full public URLs for `repo`, `demo` and `docs`. Leave out private URLs and sensitive data.
- **Verification** — Add test notes in `verification`. With a repository link, `evidence` can point to a path such as `/tree/main/tests`. Set the link text with `evidenceLabel`.

Two to four short steps work well in the architecture diagram. The bio, availability, contact details, team experience and technology layers live in [lib/portfolio.ts](../lib/portfolio.ts). A layer’s `project` field links to a case study by slug.

The seven engineering topics and examples live in [content/practices.ts](../content/practices.ts). The corresponding diagram icons are in [components/practices.tsx](../components/practices.tsx), in the same order.

## Release checks

Run these commands from the repository root after installing dependencies with `npm ci`.

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright starts the production build on port 3100 so the development preview can keep running on port 3000. The default browser is installed Chrome. For bundled Chromium, run `npx playwright install chromium` and set `PW_CHANNEL=chromium`.

Run `npm start` to preview the production build.
