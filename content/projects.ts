// Add a project here. Array order determines display order and the "next project" link.
// See docs/maintenance.md for a project template. A cover is optional.
export type Project = {
  slug: string;
  name: string;
  role: string;
  tech: string[];
  summary: string;
  problem: string;
  contribution: string;
  flow: [step: string, detail: string][];
  decisions: [title: string, rationale: string][];
  cover?: { src: string; alt: string };
  repo?: string;
  demo?: string;
  docs?: string;
  verification?: string;
  evidence?: string;
  evidenceLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "studypilot",
    name: "StudyPilot",
    role: "Backend development",
    tech: ["FastAPI", "PostgreSQL", "Gemini", "Supabase"],
    summary:
      "A study assistant that turns personal PDFs into page-linked lessons, practice questions and a plan for what to review next.",
    repo: "https://github.com/Indy-c/AI-POWERED-LEARNING-ANALYTICS-STUDY-ASSISTANT-BACKEND",
    demo: "https://studypilot-ai-8ax3.onrender.com/",
    docs: "https://studypilot-mamn.onrender.com/docs",
    problem:
      "A student misses a question, checks the source page and gets it right on a second try. Overwriting the first score would erase the evidence of what they learned.",
    contribution:
      "I worked on the FastAPI backend for guided study. It connects a student’s private document, generated lessons and practice history so the next study session can pick up where the last one ended.",
    flow: [
      ["PDF upload", "Private storage"],
      ["FastAPI", "Extract page text"],
      ["Gemini", "Generate lessons"],
      ["PostgreSQL", "Save attempts"],
    ],
    decisions: [
      [
        "Give each lesson a source",
        "PyMuPDF extracts text by page. An editable outline groups those pages into sections, so students can check an explanation against the original document.",
      ],
      [
        "Keep each attempt",
        "A retry gets a new quiz ID and covers missed concepts with different questions. The original result remains in the learner’s history while the review status changes.",
      ],
      [
        "Separate access from identity",
        "After sign-in, protected requests check the account and role in PostgreSQL. Student materials stay scoped to the owner, while administrators can see platform metrics.",
      ],
    ],
    verification:
      "The guided study tests exercise the initial submission, a targeted retry and the updated dashboard. Separate tests check that attempt history stays private across accounts.",
    evidence: "/blob/master/backend/tests/test_guided_study.py",
    evidenceLabel: "Read the workflow tests",
  },
  {
    slug: "lost-and-found",
    name: "Lost & Found",
    role: "Backend development",
    tech: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic"],
    summary:
      "A searchable lost property service that lets people verify ownership without putting private claim details in a public listing.",
    repo: "https://github.com/Indy-c/lost-and-found-backend",
    problem:
      "Someone searching for a lost bag needs enough public detail to recognize it. The person who found it still needs a way to tell a legitimate claim from a guess.",
    contribution:
      "I built the backend for posting, searching and claiming lost items. The API separates public discovery from the actions available to claimants, item owners and administrators.",
    flow: [
      ["Search", "Public listing"],
      ["Claim", "Private answers"],
      ["Decision", "Item owner"],
      ["PostgreSQL", "Persist status"],
    ],
    decisions: [
      [
        "Keep verification private",
        "Public item searches and claim submissions use separate endpoints. Claimants answer verification questions through the claim workflow.",
      ],
      [
        "Give the owner a decision",
        "Claim submission creates a record for review. The owner can inspect claims and explicitly approve or reject one through a dedicated decision endpoint.",
      ],
      [
        "Make moderation traceable",
        "Administrative actions, audit logs and rate limits support moderation. SQLAlchemy models and Alembic migrations keep the database structure reproducible.",
      ],
    ],
    verification:
      "Integration tests use PostgreSQL and create unique records on each run. The repository includes a Docker setup for reproducing the API and database locally.",
    evidence: "/tree/main/tests",
    evidenceLabel: "Browse the tests",
  },
  {
    slug: "cash-flow-copilot",
    name: "Cash Flow Copilot",
    role: "Frontend development",
    tech: ["React", "TypeScript", "Axios", "Vite"],
    summary:
      "A financial dashboard that turns a transaction CSV into a clear picture of income, spending and monthly cash flow.",
    repo: "https://github.com/Indy-c/cash-flow-copilot-frontend",
    problem:
      "A spreadsheet can tell a business owner what happened on one day. Seeing how income and expenses changed over a month takes more work.",
    contribution:
      "I built the React and TypeScript dashboard that connects a CSV import to transaction details, category summaries and monthly trends. This case study focuses on the frontend and its integration with the FastAPI service.",
    flow: [
      ["CSV file", "Select transactions"],
      ["Axios", "Upload data"],
      ["FastAPI", "Process records"],
      ["React", "Render summaries"],
    ],
    decisions: [
      [
        "Keep the records in reach",
        "The transaction table keeps dates, descriptions, amounts and categories visible alongside the summary so a user can trace a total back to its source.",
      ],
      [
        "Separate each data view",
        "Typed state keeps the transaction list, summary, category breakdown and monthly cash flow distinct. Each view corresponds to a specific response from the API.",
      ],
      [
        "Make imports repeatable",
        "The dashboard includes a reset action for clearing development data between sample imports. This makes it easier to compare different CSV files during testing.",
      ],
    ],
    verification:
      "The frontend README documents local setup and the expected API connection. The illustration here uses example transactions and contains no real financial records.",
    evidence: "/blob/main/src/App.tsx",
    evidenceLabel: "Read the dashboard code",
  },
];

const seen = new Set<string>();
for (const project of projects) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(project.slug) || seen.has(project.slug)) {
    throw new Error("Invalid or duplicate project slug: " + project.slug);
  }
  seen.add(project.slug);
}
