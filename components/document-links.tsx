import { ArrowUpRight, FileText } from "lucide-react";

const documents = [
  { label: "Resume", href: "/Min-Maw-Oo-Resume.pdf", pages: "1 page" },
  { label: "CV", href: "/Min-Maw-Oo-CV.pdf", pages: "2 pages" },
];

export default function DocumentLinks() {
  return (
    <div className="document-links">
      {documents.map(({ label, href, pages }) => (
        <a
          key={href}
          className="inline-link"
          href={href}
          type="application/pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} PDF, ${pages}, opens in a new tab`}
        >
          <FileText size={17} aria-hidden="true" />
          {label}
          <span className="micro">PDF</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
