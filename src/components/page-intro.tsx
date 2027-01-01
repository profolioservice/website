import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, description, children }: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="container pb-14 pt-16 sm:pb-20 sm:pt-24 lg:pt-28">
      <div className="max-w-[790px]" data-reveal>
        <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />{eyebrow}</p>
        <h1 className="mt-5 text-[clamp(2.8rem,7vw,5.7rem)] font-medium leading-[0.98] tracking-[-0.075em]">{title}</h1>
        <p className="mt-6 max-w-[620px] text-base leading-7 text-muted sm:text-[1.05rem]">{description}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
