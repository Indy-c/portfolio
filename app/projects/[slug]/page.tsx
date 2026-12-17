import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { GithubIcon, Mark } from "@/components/brand";
import ProjectArt from "@/components/project-art";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: project.name,
      description: project.summary,
      images: [project.cover?.src ?? "/stack.webp"],
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="case wrap">
      <header className="flex justify-between items-center">
        <Mark href="/" />
        <Link className="inline-link" href="/#projects">
          <ArrowLeft size={16} />
          All projects
        </Link>
      </header>
      <main>
        <section className="case-hero">
          <div>
            <span className="micro eyebrow">{p.role}</span>
            <h1>{p.name}</h1>
            <p>{p.summary}</p>
            <ul className="skills">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 items-center">
              {p.repo && (
                <a className="button primary" href={p.repo} target="_blank" rel="noreferrer">
                  <GithubIcon />
                  Repository
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="button secondary">
                  Live site <ArrowUpRight size={16} />
                </a>
              )}
              {p.docs && (
                <a href={p.docs} target="_blank" rel="noreferrer" className="inline-link">
                  API docs <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
          <figure>
            <ProjectArt project={p} />
            {!p.cover && <figcaption>Project illustration · Sample data</figcaption>}
          </figure>
        </section>
        <section className="case-section">
          <h2>The challenge</h2>
          <div>
            <p>{p.problem}</p>
            <p>{p.contribution}</p>
          </div>
        </section>
        <section className="architecture">
          <h2>How it works</h2>
          <ol>
            {p.flow.map(([name, desc], i) => (
              <li key={name}>
                <div>
                  <strong>{name}</strong>
                  <span>{desc}</span>
                </div>
                {i < p.flow.length - 1 && <ArrowRight size={22} />}
              </li>
            ))}
          </ol>
        </section>
        <section className="case-section">
          <h2>Key decisions</h2>
          <div>
            {p.decisions.map(([title, body]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>
        {p.verification && (
          <section className="case-section">
            <h2>{p.repo ? "Explore the code" : "Verification"}</h2>
            <div>
              <p>{p.verification}</p>
              <div className="flex gap-6 flex-wrap">
                {p.repo && p.evidence && (
                  <a
                    className="inline-link"
                    href={p.repo + p.evidence}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.evidenceLabel || "See details"} <ArrowUpRight size={16} />
                  </a>
                )}
                {slug === "studypilot" && (
                  <Link className="inline-link" href="/#playground">
                    Try the playground <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
      <footer>
        <Link href={"/projects/" + next.slug}>
          <span className="micro">Next project</span>
          <h2>
            {next.name} <ArrowRight />
          </h2>
        </Link>
      </footer>
    </div>
  );
}
