"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/site";
import { BrandMark } from "@/components/brand-mark";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hiddenOnPath, setHiddenOnPath] = useState<string | null>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const isHidden = hiddenOnPath === pathname && !open;

  const updateCtaPointer = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    el.style.setProperty("--cta-x", `${x.toFixed(1)}%`);
    el.style.setProperty("--cta-y", `${y.toFixed(1)}%`);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastY;
      if (currentY <= 40) {
        setHiddenOnPath(null);
        lastY = currentY;
        return;
      }
      if (Math.abs(delta) < 6) return;
      if (delta > 0 && currentY > 80 && !open) {
        setHiddenOnPath(pathname);
      } else if (delta < 0) {
        setHiddenOnPath(null);
      }
      lastY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, pathname]);

  return (
    <header
      onFocusCapture={() => setHiddenOnPath(null)}
      className={`site-header sticky top-0 z-40 px-4 pt-3 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 sm:pt-4 pointer-events-none ${isHidden ? "-translate-y-[calc(100%+1rem)] opacity-0" : "translate-y-0 opacity-100"}`}
    >
      <div className={`mx-auto flex h-[56px] max-w-[1200px] items-center justify-between rounded-full border border-black/[0.06] bg-white/95 px-4 shadow-[0_8px_28px_rgba(16,17,14,0.06)] backdrop-blur-md sm:px-6 ${isHidden ? "pointer-events-none" : "pointer-events-auto"}`}>
        <Link href="/" className="brand-lockup" aria-label="Profolio home">
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="font-display text-[16px] font-bold tracking-[-0.045em] text-ink">PROFOLIO</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`nav-link ${active ? "nav-link-active" : ""}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            ref={ctaRef}
            href="/contact#project"
            onClick={() => setOpen(false)}
            onPointerEnter={updateCtaPointer}
            onPointerMove={updateCtaPointer}
            className={`${buttonVariants({ variant: "primary", size: "sm" })} header-cta-btn`}
          >
            <span className="header-cta-liquid" aria-hidden="true" />
            <span className="header-cta-label">
              Start a project <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-9 items-center justify-center rounded-full border border-ink/30 text-ink transition hover:bg-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="mobile-nav mx-auto mt-2 max-w-[1200px] rounded-2xl border border-line bg-paper px-5 pb-6 pt-3 shadow-card pointer-events-auto md:hidden">
        {navigation.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className="mobile-nav-link">
              {item.label}<ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          );
        })}
        <Link href="/contact#project" onClick={() => setOpen(false)} className={buttonVariants({ variant: "primary", className: "mt-4 w-full" })}>
          Start a project <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
