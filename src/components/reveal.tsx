"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!nodes.length) return;

    const markVisible = (node: HTMLElement) => node.setAttribute("data-reveal-visible", "true");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("motion-ready");
      nodes.forEach(markVisible);
      return;
    }

    document.documentElement.classList.add("motion-ready");
    for (const node of nodes) {
      if (node.getBoundingClientRect().top < window.innerHeight * 0.92) markVisible(node);
    }

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(markVisible);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        markVisible(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -36px 0px" });

    nodes.filter((node) => node.getAttribute("data-reveal-visible") !== "true").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
