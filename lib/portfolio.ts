export const profile = {
  name: "Min Maw Oo",
  title: "Full-Stack Developer",
  tagline: "Building reliable systems and intuitive interfaces.",
  availability: "Open to Work",
  github: "https://github.com/Indy-c",
  email: "minmawoo1324@gmail.com",
  about:
    "I’m Min Maw Oo, a Computer Science student from Myanmar currently studying at Rangsit University in Thailand. I also hold a UK HND in Computing. I started my development journey by building APIs and working with databases using Python, FastAPI and PostgreSQL.",

  focus:
    "I’m now expanding my frontend skills with React and TypeScript because I enjoy building complete, production-ready applications. I’m looking for a backend or full-stack internship where I can contribute to meaningful projects, learn from experienced developers and grow as a software engineer.",
};

export const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["stack", "Stack"],
  ["practices", "Practices"],
  ["projects", "Projects"],
  ["playground", "Playground"],
] as const;

export const artist = {
  title: "Artist Platform · Private team project",
  description:
    "As one of two backend developers on a five-person team, I worked on campaign management and coupon validation, and wrote API test cases for both features. One of the challenges we faced was inconsistent campaign scheduling across time zones. I identified and fixed the issue, gaining practical experience in handling dates and time zones in backend systems. I also tested payment flows using Stripe’s sandbox environment and fixed issues in the payment integration.",
};

export const layers = [
  {
    name: "Frontend",
    skills: ["React", "TypeScript", "JavaScript"],
    detail:
      "I connect user actions to API responses. In Cash Flow Copilot, one CSV upload feeds a transaction table and monthly summaries.",
    project: "cash-flow-copilot",
  },
  {
    name: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "REST APIs"],
    detail:
      "I design APIs around the decisions an application needs to make. In StudyPilot, a submitted answer determines which concepts the next quiz should revisit.",
    project: "studypilot",
  },
  {
    name: "Database",
    skills: ["PostgreSQL", "Supabase", "SQLAlchemy", "Alembic"],
    detail:
      "I model relationships and manage schema changes. Lost & Found connects public items to private claims and owner decisions.",
    project: "lost-and-found",
  },
  {
    name: "Authentication",
    skills: ["JWT", "Google OAuth", "bcrypt"],
    detail:
      "I work on sign-in and access checks. StudyPilot verifies the user’s account and role before returning private learning materials.",
    project: "studypilot",
  },
  {
    name: "AI integration",
    skills: ["Gemini API", "OpenAI API", "PDF processing"],
    detail:
      "I turn documents into structured input for language models. StudyPilot uses Gemini to create practice questions tied to specific pages.",
    project: "studypilot",
  },
  {
    name: "Infrastructure",
    skills: ["Docker", "Render", "GitHub Actions", "pytest"],
    detail:
      "I use containers, automated tests and deployment workflows to keep releases repeatable. StudyPilot runs on Render with a PostgreSQL database.",
    project: "studypilot",
  },
] as const;

export const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
