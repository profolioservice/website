"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, workCategories, type WorkCategory } from "@/data/site";

export function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All Work");
  const reduceMotion = useReducedMotion();
  const visibleProjects = activeCategory === "All Work"
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="mb-7 flex flex-wrap gap-2">
        {workCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={activeCategory === item}
            onClick={() => setActiveCategory(item)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 ${activeCategory === item ? "border-ink bg-ink text-white" : "border-ink/35 bg-transparent text-ink hover:bg-lime"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-live="polite" aria-relevant="additions removals">
        {visibleProjects.length === 0 ? (
          <p className="col-span-full py-12 text-center text-sm text-muted" role="status">
            No projects available in this category yet.
          </p>
        ) : visibleProjects.map((project, index) => (
          <motion.article
            layout
            initial={false}
            key={project.id}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 0.8, 0.25, 1] }}
            className="concept-card"
          >
            <div className={`concept-canvas concept-canvas--${project.accent}`} role="img" aria-label={`Abstract concept website mockup for ${project.title}`}>
              <span className="concept-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="concept-open-mark" aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.7} /></span>
              <div className="concept-window" aria-hidden="true">
                <div className="concept-window-bar"><span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" /><div className="ml-auto h-1.5 w-14 bg-[#d8d7ce]" /></div>
                <div className="concept-window-body">
                  <p className="text-[0.46rem] font-semibold tracking-[0.15em] text-[#62635c]">{project.eyebrow}</p>
                  <p className="concept-preview-title mt-3">{project.mockTitle}</p>
                  <div className="mt-3 h-1 w-14 bg-[#c9c8be]" />
                  <div className="mt-1.5 h-1 w-20 bg-[#deddd4]" />
                </div>
                <div className="concept-preview-block" />
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-[#596d18]"><span className="size-1.5 rounded-full bg-[#596d18]" aria-hidden="true" />Concept Project</div>
              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[1.08rem] font-medium leading-tight tracking-[-0.045em]">{project.title}</h3>
                <span className="text-[0.65rem] text-muted">{project.category}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">{project.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-5 text-xs leading-5 text-muted">These are original visual explorations, not client projects or endorsements.</p>
    </div>
  );
}
