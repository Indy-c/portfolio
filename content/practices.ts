export const practices = [
  {
    name: "Architecture",
    detail: "I organize backend code around business rules. In a modular monolith, features like accounts and quizzes can have their own boundaries while I still deploy one application.",
    tools: ["Domain-driven design", "Modular monolith"],
  },
  {
    name: "Security",
    detail: "I check what each user can access after sign-in. In Lost & Found, I keep claim answers out of public listings so the item owner can review them privately. I also limit repeated requests to protect connected APIs.",
    tools: ["Google OAuth 2.0", "JWT", "bcrypt", "Rate limiting"],
  },
  {
    name: "Performance",
    detail: "When the same data comes up in request after request, I look for ways to avoid repeating the database query. With Redis, the key question is how long a cached answer can stay useful before it needs a refresh.",
    tools: ["Redis", "Caching"],
  },
  {
    name: "Testing",
    detail: "I test individual functions and the steps a user takes. In StudyPilot, I check that a retry creates a new quiz, keeps the original score and updates the student’s dashboard.",
    tools: ["pytest", "Unit tests", "Integration tests"],
  },
  {
    name: "Deployment & CI",
    detail: "I run tests before pushing code and use GitHub Actions to repeat checks in CI. I use Docker for consistent environments, Vercel for frontend deployments and Render for backend services.",
    tools: ["Docker", "Git hooks", "GitHub Actions", "Vercel", "Render"],
  },
  {
    name: "API integrations",
    detail: "I connect apps to email and AI services. I use Brevo for transactional emails. In StudyPilot, I send material from a PDF to Gemini and link the generated questions back to their source pages.",
    tools: ["Brevo", "Gemini API", "OpenAI API"],
  },
  {
    name: "Database engineering",
    detail: "I use Supabase to host PostgreSQL databases, model relationships with SQLAlchemy and track schema changes with Alembic. UUIDs let me give records stable IDs as the data changes.",
    tools: ["PostgreSQL", "Supabase", "SQLAlchemy", "Alembic", "UUID"],
  },
] as const;
