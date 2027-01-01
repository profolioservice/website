import { processSteps } from "@/data/site";

export function ProcessSteps() {
  return (
    <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
      {processSteps.map((step, index) => (
        <li key={step.number} data-reveal className="relative">
          <div className="flex items-center gap-3">
            <span className="process-number" aria-label={`Step ${index + 1}`}>{step.number}</span>
            {index < processSteps.length - 1 && <span className="hidden h-px flex-1 bg-line lg:block" aria-hidden="true" />}
          </div>
          <h3 className="mt-5 text-xl font-medium tracking-[-0.04em]">{step.title}</h3>
          <p className="mt-2 max-w-[240px] text-sm leading-6 text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
