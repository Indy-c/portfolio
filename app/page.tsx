import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, UsersRound } from "lucide-react";
import portrait from "@/assets/min-maw-oo.jpg";
import { projects } from "@/content/projects";
import { artist, profile } from "@/lib/portfolio";
import Navigation from "@/components/navigation";
import { Hero, Contact } from "@/components/hero";
import Layers from "@/components/layers";
import Practices from "@/components/practices";
import Playground from "@/components/playground";
import ProjectArt from "@/components/project-art";
import Motion from "@/components/motion";
import DocumentLinks from "@/components/document-links";

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/stack-small.webp" media="(max-width: 800px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/stack.webp" media="(width > 800px)" fetchPriority="high" />
      <a className="skip" href="#about">
        Skip introduction
      </a>
      <Navigation />
      <main>
        <Hero />
        <section id="about" className="section wrap bio">
          <span className="section-light" aria-hidden="true" />
          <div className="portrait" data-reveal>
            <Image
              src={portrait}
              alt="Min Maw Oo overlooking the city at night"
              sizes="(max-width: 760px) 120vw, 58vw"
            />
          </div>
          <div data-reveal>
            <span className="eyebrow micro">About me</span>
            <h2>
              Backend roots.
              <br />
              <em>Full-stack focus.</em>
            </h2>
            <p>{profile.about}</p>
            <p>{profile.focus}</p>
            <div className="location micro">
              <MapPin size={15} />
              Based in Thailand
            </div>
            <DocumentLinks />
          </div>
        </section>
        <Layers />
        <Practices />
        <section className="section wrap" id="projects">
          <span className="section-light" aria-hidden="true" />
          <div data-reveal>
            <span className="eyebrow micro">Projects</span>
            <h2>
              Selected work<span>.</span>
            </h2>
          </div>
          {projects.map((p, i) => (
            <article key={p.slug} className="work-row" data-reveal>
              <div className="work-copy">
                <span className="micro">
                  {String(i + 1).padStart(2, "0")} &nbsp; / &nbsp; {p.role}
                </span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul className="skills">
                  {p.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  href={"/projects/" + p.slug}
                  className="inline-link"
                  aria-label={"View " + p.name + " case study"}
                >
                  View case study <ArrowUpRight size={18} />
                </Link>
              </div>
              <ProjectArt project={p} />
            </article>
          ))}
          <article className="collab" data-reveal>
            <div>
              <span className="micro flex items-center gap-2">
                <UsersRound size={17} />
                Team experience
              </span>
              <h3>{artist.title}</h3>
            </div>
            <p>{artist.description}</p>
          </article>
        </section>
        <Playground />
      </main>
      <Contact />
      <Motion />
    </>
  );
}
