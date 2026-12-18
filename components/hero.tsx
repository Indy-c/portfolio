"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDownRight, ArrowUp, Check, Copy, Mail, Pause, Play } from "lucide-react";
import { profile } from "@/lib/portfolio";
import { GithubIcon } from "./brand";
import DocumentLinks from "./document-links";
import { Landscape, Monogram } from "./scene";

function watchMotion(update: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export function Hero() {
  const reduced = useSyncExternalStore(
    watchMotion,
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const [paused, setPaused] = useState(false);
  return (
    <section id="home" className={paused ? "hero paused" : "hero"} aria-label="Introduction">
      <div className="hero-art" aria-hidden="true">
        <div className="poster" />
        {!reduced && <Monogram paused={paused} />}
      </div>
      <div className="wrap hero-content">
        <div className="availability">
          <i />
          {profile.availability}
        </div>
        <h1>{profile.name}</h1>
        <p className="role">{profile.title}</p>
        <p className="tagline">{profile.tagline}</p>
        <div className="hero-buttons flex flex-wrap items-center gap-3">
          <a className="button primary" href="#projects">
            View my work <ArrowDownRight size={19} />
          </a>
          <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer">
            <GithubIcon />
            GitHub
          </a>
        </div>
      </div>
      <div className="hero-bottom flex items-center justify-between">
        <a className="scroll-link micro" href="#about">
          <span className="scroll-wheel" aria-hidden="true" />
          Scroll to explore
        </a>
        {!reduced && (
          <button className="pause micro" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={17} /> : <Pause size={17} />}
            {paused ? "Play motion" : "Pause motion"}
          </button>
        )}
      </div>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email to copy it manually");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2800);
  }
  return (
    <footer id="contact">
      <span className="section-light" aria-hidden="true" />
      <Landscape />
      <div className="wrap contact-content" data-reveal>
        <span className="eyebrow micro">Contact</span>
        <h2>
          Let’s build something
          <br />
          <em>meaningful.</em>
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <a className="button primary" href={"mailto:" + profile.email}>
            <Mail size={18} />
            Email me
          </a>
          <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer">
            <GithubIcon />
            GitHub
          </a>
        </div>
        <div className="email-line">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <button aria-label="Copy email address" onClick={copy}>
            {status === "Email copied" ? <Check size={17} /> : <Copy size={16} />}
          </button>
          <span role="status">{status}</span>
        </div>
        <DocumentLinks />
      </div>
      <div className="wrap colophon">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}
