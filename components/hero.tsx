"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import {
  ArrowDownRight,
  Box,
  Check,
  ChevronUp,
  Copy,
  Image as ImageIcon,
  Mail,
  Pause,
  Play,
  Rotate3D,
} from "lucide-react";
import { profile } from "@/lib/portfolio";
import { GithubIcon } from "./brand";
import DocumentLinks from "./document-links";

const Scene = dynamic(() => import("./scene"), { ssr: false });

function watchMotion(update: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function useStage() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);
  const reduced = useSyncExternalStore(
    watchMotion,
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  useEffect(() => {
    const node = host.current!;
    let tested = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting || tested) return;
        tested = true;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gl = document.createElement("canvas").getContext("webgl2");
        setSupported(!!gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      },
      { rootMargin: "80px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);
  return { host, visible, supported, reduced, fail: () => setSupported(false) };
}

export function Hero() {
  const { host, visible, supported, reduced, fail } = useStage();
  const [inspect, setInspect] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!visible || paused || reduced || inspect) return;
    const node = host.current!;
    const glow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      node.style.setProperty("--light-x", event.clientX + "px");
      node.style.setProperty("--light-y", event.clientY + "px");
    };
    window.addEventListener("pointermove", glow);
    return () => window.removeEventListener("pointermove", glow);
  }, [visible, paused, inspect, reduced, host]);
  const controls = supported && !reduced;
  const live = controls && inspect && ready;
  return (
    <section
      id="home"
      className={"hero" + (live ? " inspecting" : "") + (paused ? " paused" : "")}
      aria-label="Introduction"
    >
      <div ref={host} className="hero-art">
        <div className="poster" aria-hidden="true">
          <svg className="trails" viewBox="0 0 1672 941" fill="none">
            <path d="M-30 774 C280 853 340 840 555 654 S913 621 1165 499 S1511 504 1700 220" />
            <path d="M-30 776 C290 891 343 799 545 655 S932 562 1154 490 S1527 499 1710 270" />
            <path d="M-30 745 C270 912 395 773 552 653 S915 659 1160 490 S1499 559 1740 188" />
            <path d="M-30 847 C210 810 377 855 524 692 S980 516 1131 501 S1493 463 1720 271" />
          </svg>
        </div>
        {controls && inspect && (
          <Scene
            variant="inspect"
            active={visible && !paused}
            onReady={() => setReady(true)}
            onFailure={fail}
          />
        )}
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
        <div className="flex items-center gap-3">
          {controls && (
            <button
              className="view-switch"
              aria-pressed={live}
              aria-busy={inspect && !ready}
              onClick={() => {
                setReady(false);
                setInspect(!inspect);
                setPaused(false);
              }}
            >
              {live ? <ImageIcon size={16} /> : <Box size={17} />}
              {live ? "Cinematic view" : inspect ? "Loading 3D…" : "Explore in 3D"}
            </button>
          )}
          {!reduced && (
            <button
              className="circle pause"
              aria-label={paused ? "Play animation" : "Pause animation"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? (
                <Play size={14} fill="currentColor" />
              ) : (
                <Pause size={14} fill="currentColor" />
              )}
            </button>
          )}
        </div>
      </div>
      {live && !paused && (
        <span className="drag-hint micro">
          <Rotate3D size={17} /> Drag to rotate
        </span>
      )}
    </section>
  );
}

export function Contact() {
  const { host, visible, supported, reduced, fail } = useStage();
  const [status, setStatus] = useState("");
  const timer = useRef<number>(0);
  const [ready, setReady] = useState(false);
  const active = supported && !reduced;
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
      <div
        className={"closing-art" + (active && ready ? " loaded" : "")}
        ref={host}
        aria-hidden="true"
      >
        <div className="poster" />
        {active && (
          <Scene
            active={visible}
            variant="closing"
            onFailure={fail}
            onReady={() => setReady(true)}
          />
        )}
      </div>
      <div className="wrap relative" data-reveal>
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
        <div className="colophon">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#home">
            Back to top <ChevronUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
