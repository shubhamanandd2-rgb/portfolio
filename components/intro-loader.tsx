"use client";

import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [greeting, setGreeting] = useState("Namaste");

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(false);
      return;
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const helloTimer = window.setTimeout(() => setGreeting("Hello"), 530);

    const removeTimer = window.setTimeout(() => {
      setIsVisible(false);
      document.documentElement.style.overflow = previousOverflow;
    }, 1680);

    return () => {
      window.clearTimeout(helloTimer);

      window.clearTimeout(removeTimer);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="intro-loader" role="status" aria-live="polite" aria-atomic="true">
      <div className="intro-loader__header">
        <span className="intro-loader__mark" aria-hidden="true">SA</span>
        <span className="intro-loader__name">Shubham Anand</span>
        <span className="intro-loader__folio">Portfolio / 2026</span>
      </div>
      <div className="intro-loader__main">
        <p className="intro-loader__eyebrow">A little greeting from Patna</p>
        <p key={greeting} className="intro-loader__greeting">{greeting}<span aria-hidden="true">.</span></p>
        <p className="intro-loader__subline">UI / UX <span aria-hidden="true">·</span> Product <span aria-hidden="true">·</span> Visuals</p>
      </div>
      <div className="intro-loader__footer">
        <span>Made with thought</span>
        <span className="intro-loader__progress" aria-hidden="true"><span /></span>
        <span>Let&apos;s begin <i aria-hidden="true">↗</i></span>
      </div>
    </div>
  );
}