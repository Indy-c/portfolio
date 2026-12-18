"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, CodeXml, Folder, House, Layers, Menu, Terminal, User, X } from "lucide-react";
import { nav } from "@/lib/portfolio";
import { Mark } from "./brand";

const sectionIcons = {
  home: House,
  about: User,
  stack: Layers,
  practices: CodeXml,
  projects: Folder,
  playground: Terminal,
};

export default function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !bar.current?.contains(target) && !toggle.current?.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useLayoutEffect(() => {
    const menu = bar.current!;
    const selected = menu.querySelector<HTMLElement>("[aria-current]");
    if (!selected) return;
    const placeHighlight = () => {
      if (!selected.offsetWidth) return;
      menu.style.setProperty("--pill-x", selected.offsetLeft + "px");
      menu.style.setProperty("--pill-width", selected.offsetWidth + "px");
    };
    placeHighlight();
    const observer = new ResizeObserver(placeHighlight);
    observer.observe(menu);
    return () => observer.disconnect();
  }, [active, open]);

  useEffect(() => {
    let travel: number | undefined;
    const ease = gsap.parseEase("power2.inOut");
    const sections = [...nav.map(([id]) => id), "contact"].map((id) =>
      document.getElementById(id)!,
    );
    const update = () => {
      if (travel !== undefined) return;
      const current = sections
        .filter((node) => node.getBoundingClientRect().top <= window.innerHeight * 0.35)
        .at(-1);
      setActive(current?.id ?? "home");
    };
    const finish = () => {
      document.documentElement.classList.remove("section-scroll");
      travel = undefined;
      update();
    };
    const stop = () => {
      if (travel === undefined) return;
      cancelAnimationFrame(travel);
      finish();
    };
    const navigate = (event: MouseEvent) => {
      if (
        event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !(event.target instanceof Element) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]:not(.skip)');
      if (!link) return;
      const section = sections.find((node) => node.id === link.hash.slice(1));
      if (!section) return;

      event.preventDefault();
      stop();
      const root = document.documentElement;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const destination = gsap.utils.clamp(
        0, root.scrollHeight - innerHeight, scrollY + section.getBoundingClientRect().top - offset,
      );
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      // Keep the selected destination lit while passing intermediate sections.
      setActive(section.id);
      root.classList.add("section-scroll");
      // Use elapsed time so GSAP's lag smoothing can't prolong navigation on slow frames.
      const from = scrollY;
      const distance = destination - from;
      const duration = gsap.utils.clamp(550, 1250, 480 + Math.abs(distance) / 5.3);
      const start = performance.now();
      const move = (now: number) => {
        const progress = gsap.utils.clamp(0, 1, (now - start) / duration);
        window.scrollTo({ top: from + distance * ease(progress), behavior: "instant" });
        if (progress < 1) travel = requestAnimationFrame(move);
        else finish();
      };
      travel = requestAnimationFrame(move);
    };
    update();
    const interrupts = ["wheel", "touchstart", "pointerdown", "keydown", "popstate", "resize"];
    interrupts.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    document.addEventListener("click", navigate);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      if (travel !== undefined) cancelAnimationFrame(travel);
      document.documentElement.classList.remove("section-scroll");
      interrupts.forEach((type) => window.removeEventListener(type, stop));
      document.removeEventListener("click", navigate);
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
      <nav ref={bar} id="primary" aria-label="Main" className={"nav-glass" + (open ? " open" : "")}>
        {nav.map(([id, label]) => {
          const Icon = sectionIcons[id];
          return (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
              <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
              {label}
            </a>
          );
        })}
      </nav>
      <a className="talk" href="#contact">
        Let’s talk <ArrowUpRight size={17} />
      </a>
    </header>
  );
}
