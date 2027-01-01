import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, description, align = "left" }: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`mb-8 max-w-[690px] ${align === "center" ? "mx-auto text-center" : ""}`} data-reveal>
      <p className={`section-kicker ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.065em]">{title}</h2>
      {description && <p className={`mt-4 max-w-[560px] text-sm leading-6 text-muted ${align === "center" ? "mx-auto" : ""}`}>{description}</p>}
    </div>
  );
}
