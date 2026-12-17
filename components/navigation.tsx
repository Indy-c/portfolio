"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav } from "@/lib/portfolio";
import { Mark } from "./brand";

export default function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = [...nav.map(([id]) => id), "contact"].map((id) =>
      document.getElementById(id)!,
    );
    const update = () => {
      const current = sections
        .filter((node) => node.getBoundingClientRect().top <= window.innerHeight * 0.35)
        .at(-1);
      setActive(current?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header
      className={"site-header " + (active === "home" ? "" : "past-hero")}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Mark />
      <button
        className="menu-toggle circle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-controls="primary"
        aria-expanded={open}
        ref={toggle}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="primary" aria-label="Main" className={"nav-glass" + (open ? " open" : "")}>
        {nav.map(([id, label]) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <a className="talk" href="#contact">
        Let’s talk <ArrowUpRight size={17} />
      </a>
    </header>
  );
}
