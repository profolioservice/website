import { ArrowUpRight, Building2, Code2, Compass, LayoutGrid, MousePointer2, PanelsTopLeft, RefreshCw } from "lucide-react";
import { services } from "@/data/site";

const icons = {
  compass: Compass,
  layout: LayoutGrid,
  panels: PanelsTopLeft,
  mouse: MousePointer2,
  building: Building2,
  refresh: RefreshCw,
  code: Code2,
} as const;

export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  const items = compact ? services.slice(0, 6) : services;
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((service) => {
        const Icon = icons[service.icon];
        return (
          <article key={service.number} data-reveal className={`service-card service-card--${service.accent}`}>
            <div className="service-card-top">
              <span className="service-card-number">{service.number}</span>
              <span className="service-card-arrow" aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.7} /></span>
            </div>
            <Icon className="service-card-icon" size={25} strokeWidth={1.35} aria-hidden="true" />
            <div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
