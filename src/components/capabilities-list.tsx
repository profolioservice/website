import { services } from "@/data/site";

export function CapabilitiesList() {
  return (
    <section className="capabilities-section py-16 sm:py-24" aria-labelledby="capabilities-heading">
      <div className="container grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div data-reveal>
          <p className="capabilities-eyebrow">03 / CAPABILITIES</p>
          <h2 id="capabilities-heading" className="capabilities-heading mt-5">All the moving<br /><span>parts, in focus.</span></h2>
          <p className="mt-5 max-w-[350px] text-sm leading-6 text-white/60">One clear direction, thoughtfully carried through design and development.</p>
        </div>
        <ul className="capabilities-list" aria-label="Studio capabilities">
          {services.map((service) => (
            <li key={service.number} className="capability-row" data-reveal>
              <span className="capability-number">{service.number}</span>
              <h3>{service.title}</h3>
              <span className="capability-mark" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
