"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ExperienceEnhancements() {
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero-kicker", { y: 12, opacity: 0, duration: 0.5 })
        .from(".hero-title-line", { yPercent: 110, duration: 0.72, stagger: 0.1 }, "-=0.2")
        .from(".hero-deck", { y: 18, opacity: 0, duration: 0.55 }, "-=0.35")
        .from(".hero-portrait", { y: 24, rotate: 2, opacity: 0, duration: 0.8 }, "-=0.45")
        .from(".hero-note", { scale: 0.7, opacity: 0, duration: 0.4 }, "-=0.4");

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });

    },
  );

  return null;
}
