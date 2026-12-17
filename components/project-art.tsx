import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChartNoAxesCombined,
  Fingerprint,
  MapPin,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import type { Project } from "@/content/projects";

// Illustrative project previews. All values are fictional example data.
export default function ProjectArt({ project }: { project: Project }) {
  const { slug, cover } = project;
  if (cover)
    return (
      <div className="art-window">
        <div className="project-art">
          <Image
            fill
            src={cover.src}
            alt={cover.alt}
            sizes="(max-width: 800px) 90vw, 46vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    );
  return (
    <div className={"art-window " + slug} aria-hidden="true">
      <div className="project-art">
        {!["studypilot", "lost-and-found", "cash-flow-copilot"].includes(slug) && (
          <div className="cover-fallback">
            <span>{project.name}</span>
            <small>{project.tech.slice(0, 3).join("  /  ")}</small>
          </div>
        )}
        {slug === "studypilot" && (
          <div className="preview lesson">
            <div className="preview-brand">
              <BookOpen /> StudyPilot
            </div>
            <small>Database systems &nbsp; / &nbsp; Page 24</small>
            <strong>Understanding SQL joins</strong>
            <div className="lesson-row">
              <Check /> Inner joins <span>Practiced</span>
            </div>
            <div className="lesson-row">
              <BookOpen /> Outer joins <span>Review</span>
            </div>
            <div className="progress">
              <i />
            </div>
          </div>
        )}
        {slug === "lost-and-found" && (
          <div className="claim">
            <div className="contour" />
            <div className="contour" />
            <div className="contour" />
            <div className="pin">
              <MapPin strokeWidth={1.3} />
            </div>
            <div className="claim-note">
              <Fingerprint /> Ownership verified <ShieldCheck />
            </div>
          </div>
        )}
        {slug === "cash-flow-copilot" && (
          <div className="preview money">
            <div className="preview-brand">
              <Wallet /> Cash Flow Copilot
            </div>
            <small>Monthly net cash flow</small>
            <strong>
              $4,280.00 <ArrowUpRight />
            </strong>
            <div className="bars">
              {[33, 58, 46, 71, 57, 78, 52, 66, 85, 78, 88, 100].map((value, i) => (
                <i key={i} style={{ height: value + "%" }} />
              ))}
            </div>
            <small className="flex justify-between">
              <span>Jan</span>
              <ChartNoAxesCombined size={16} />
              <span>Dec</span>
            </small>
          </div>
        )}
      </div>
    </div>
  );
}
