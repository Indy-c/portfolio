"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Braces,
  Database,
  Fingerprint,
  Cloud,
  Cpu,
  PanelsTopLeft,
} from "lucide-react";
import { projects } from "@/content/projects";
import { layers } from "@/lib/portfolio";

const icons = [PanelsTopLeft, Braces, Database, Fingerprint, Cpu, Cloud];
export default function Layers() {
  const [selected, select] = useState(1);
  const layer = layers[selected];
  const project = projects.find((item) => item.slug === layer.project);
  return (
    <section id="stack" className="section wrap">
      <span className="section-light" aria-hidden="true" />
      <div data-reveal>
        <span className="eyebrow micro">Engineering</span>
        <h2>
          Inside my stack<span>.</span>
        </h2>
      </div>
      <div className="layers-layout" data-reveal>
        <div className="layer-options" role="group" aria-label="Technology layers">
          {layers.map((item, i) => {
            const Icon = icons[i];
            return (
              <button
                key={item.name}
                onClick={() => select(i)}
                aria-pressed={i === selected}
                aria-controls="layer-info"
              >
                <Icon size={20} strokeWidth={1.6} />
                {item.name}
                <span className="micro">0{i + 1}</span>
              </button>
            );
          })}
        </div>
        <svg viewBox="0 0 420 485" className="layer-illustration" aria-hidden="true">
          <defs>
            <linearGradient id="plate" x2="1" y2="1">
              <stop stopColor="#385069" />
              <stop offset=".48" stopColor="#0e1b2a" />
              <stop offset="1" stopColor="#254465" />
            </linearGradient>
            <linearGradient id="edge">
              <stop stopColor="#1b3c62" />
              <stop offset=".5" stopColor="#bfe5ff" />
              <stop offset="1" stopColor="#335b8b" />
            </linearGradient>
            <linearGradient id="activePlate" x2=".8" y2=".7">
              <stop stopColor="#dcf6ff" />
              <stop offset=".62" stopColor="#5dacf6" />
              <stop offset="1" stopColor="#1273c5" />
            </linearGradient>
            <path
              id="tile"
              d="M40 80Q28 75 40 69L196 4Q210 -2 224 4L380 69Q392 75 380 80L224 146Q210 152 196 146Z"
            />
          </defs>
          <path d="M210 0V485M35 76v338M385 76v338" strokeDasharray="2 6" stroke="#709acc" />
          {layers
            .map((item, i) => (
              <g
                key={item.name}
                className={i === selected ? "lit" : ""}
                transform={`translate(0 ${i * 60 + 27})`}
                onClick={() => select(i)}
              >
                <use href="#tile" y="10" fill="#080d17" stroke="url(#edge)" strokeWidth="1.6" />
                <use
                  href="#tile"
                  stroke="url(#edge)"
                  fill={i === selected ? "url(#activePlate)" : "url(#plate)"}
                />
                <path
                  d="M79 75 210 20 341 75 210 130Z"
                  fill="none"
                  stroke="#d9eeff"
                  opacity=".28"
                />
                <circle cx="252" cy="140" r="2.6" fill="#92daff" />
                <circle cx="262" cy="136" r="2.6" fill="#92daff" />
              </g>
            ))
            .reverse()}
        </svg>
        <div className="layer-info" id="layer-info" aria-live="polite">
          <div key={layer.name} className="fade">
            <span className="micro">Layer 0{selected + 1} / 06</span>
            <h3>{layer.name}</h3>
            <p>{layer.detail}</p>
            <ul className="skills">
              {layer.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {project && (
              <Link href={"/projects/" + project.slug} className="inline-link">
                See {project.name} <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
