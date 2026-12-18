"use client";

import { useState } from "react";
import {
  Blocks, Cable, ChevronDown, Database, Gauge, GitBranch, ShieldCheck, TestTubeDiagonal,
} from "lucide-react";
import { practices } from "@/content/practices";

const icons = [Blocks, ShieldCheck, Gauge, TestTubeDiagonal, GitBranch, Cable, Database];

// Split the original 28 ellipses into opposing quarter arcs. Moving the
// two sets equally in opposite directions carries their crossings outward
// while keeping the ring and its spokes at a fixed angle.
function RollingMesh() {
  return (
    <g className="orbit-rings" stroke="url(#orbit-edge)" strokeOpacity=".38">
      {[1, 0].map((sweep) => (
        <g key={sweep} className="mesh-arcs">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              transform={`translate(240 240) rotate(${i * 180 / 28})`}
              d={sweep
                ? "M0 -89 A149 89 0 0 1 149 0 M0 89 A149 89 0 0 1 -149 0"
                : "M0 -89 A149 89 0 0 0 -149 0 M0 89 A149 89 0 0 0 149 0"}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

export default function Practices() {
  const [active, setActive] = useState(0);
  const Current = icons[active];
  const step = 360 / practices.length;

  return (
    <section className="section wrap" id="practices" aria-labelledby="practices-title">
      <span className="section-light" aria-hidden="true" />
      <div data-reveal>
        <span className="eyebrow micro">How I build</span>
        <h2 id="practices-title">Engineering practices<span>.</span></h2>
      </div>
      <div className="practice-layout" data-reveal>
        <div className="practice-orbit" role="group" aria-label="Explore engineering practices">
          <svg viewBox="0 0 480 480" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="orbit-edge" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#328fff" stopOpacity=".2" />
                <stop offset=".45" stopColor="#c5eeff" />
                <stop offset="1" stopColor="#2667aa" stopOpacity=".3" />
              </linearGradient>
            </defs>
            <circle cx="240" cy="240" r="220" stroke="#91cbff" strokeOpacity=".4" strokeDasharray="1 6" />
            <circle cx="240" cy="240" r="185" stroke="url(#orbit-edge)" />
            <RollingMesh />
            <g className="orbit-pointer" style={{ transform: `rotate(${active * step}deg)` }}>
              <path d="M240 165V56" stroke="#9adfff" strokeWidth="2" />
              <path d="M207 163L240 56L273 163Z" fill="#49adff" opacity=".13" />
            </g>
          </svg>
          <div className="practice-core" aria-hidden="true">
            <Current key={active} className="fade" size={48} strokeWidth={1.3} />
          </div>
          {practices.map(({ name }, i) => {
            const Icon = icons[i];
            const angle = i * step * Math.PI / 180;
            return (
              <button key={name} aria-label={name} aria-pressed={active === i}
                title={name} onClick={() => setActive(i)}
                style={{ left: 50 + 185 / 4.8 * Math.sin(angle) + "%",
                  top: 50 - 185 / 4.8 * Math.cos(angle) + "%" }}>
                <Icon size={22} />
              </button>
            );
          })}
        </div>
        <div className="practice-list">
          {practices.map(({ name, detail, tools }, i) => (
            <div key={name} className="practice-item">
              <h3>
                <button aria-expanded={active === i} aria-disabled={active === i}
                  aria-controls={`practice-${i}`} onClick={() => setActive(i)}>
                  <span className="micro" aria-hidden="true">0{i + 1}</span>
                  {name}
                  <ChevronDown size={18} />
                </button>
              </h3>
              <div id={`practice-${i}`} className="practice-detail" aria-hidden={active !== i}>
                <div>
                  <p>{detail}</p>
                  <ul className="skills">
                    {tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
