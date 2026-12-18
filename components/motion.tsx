"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Use the stationary section edges as cues in either scroll direction.
      gsap.utils.toArray<HTMLElement>(".section-light").forEach((light) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: light.parentElement,
            start: "top bottom",
            end: "clamp(top 12%)",
            scrub: 0.18,
          },
        })
          .fromTo(light, { scaleX: 0.04 }, { scaleX: 1, ease: "power2.out", duration: 1 })
          .to(light, { opacity: 1, duration: 0.3 }, 0)
          .to(light, { opacity: 0, duration: 0.5 }, 0.5);
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: "#home",
          start: "bottom bottom",
          end: "bottom 12%",
          scrub: true,
        },
      })
        .to(".hero-content", { scale: 0.88, opacity: 0.12, ease: "power1.in" }, 0)
        .to(".hero-art", { yPercent: 23, scale: 1.14, opacity: 0.2, ease: "none" }, 0);

      // Bring the landscape into view in depth, then unwind it on the way back up.
      gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top bottom",
          end: "clamp(top 4%)",
          scrub: 0.22,
        },
      })
        .from(".moon", { yPercent: 24, opacity: 0, ease: "power1.out" }, 0)
        .from(".ridge", {
          yPercent: (i) => 9 + i * 7,
          opacity: 0,
          stagger: 0.06,
          ease: "power1.out",
        }, 0);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "clamp(top 56%)",
            scrub: 0.23,
            invalidateOnRefresh: true,
          },
        });
        reveal.from(element, {
          y: () => Math.min(96, innerHeight * 0.11),
          scale: 0.94,
          transformOrigin: "center top",
          ease: "power1.out",
        });
        // Finish the fade early so text stays readable if scrolling stops.
        reveal.from(element, { opacity: 0, duration: 0.3 }, 0);
        const artwork = element.querySelector(".project-art");
        if (artwork) reveal.from(artwork, { scale: 1.22, ease: "power1.out" }, 0);
        if (element.matches(".portrait")) {
          reveal.from(element, { clipPath: "inset(0 16% 20% round 18px)" }, 0);
        }
      });

      // Follow the section edge so the list still animates on phones without the orbit.
      gsap.timeline({
        scrollTrigger: {
          trigger: "#practices",
          start: "top 54%",
          end: "top 5%",
          scrub: 0.35,
        },
      })
        .from(".practice-orbit", { scale: 0.65, ease: "power1.out" }, 0)
        .from(".orbit-rings", { scale: 0.32, ease: "power1.out" }, 0)
        .from(".practice-item", {
          y: 35,
          opacity: 0.15,
          duration: 0.32,
          stagger: 0.045,
          ease: "power1.out",
        }, 0);

      // Unfold the six plates from the same point in the SVG viewBox.
      gsap.from(".layer-illustration g", {
        y: 177,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: "#stack",
          start: "top 40%",
          end: "top 4%",
          scrub: 0.2,
        },
      });

      // A quiz response or a different stack selection can shift later sections.
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(document.body);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);
  return null;
}
