import { BrandMark } from "@/components/brand-mark";

export function BrowserMockup() {
  return (
    <div className="hero-stage" aria-label="Layered lime glow shapes and floating Profolio browser preview">
      <div className="hero-sculpture hero-float" aria-hidden="true">
        <div className="hero-glow-oval" />
        <div className="hero-glow-ring" />
      </div>

      <div className="hero-browser-wrap" aria-hidden="true">
        <div className="hero-brand-badge">
          <BrandMark className="h-[18px] w-[18px]" />
        </div>

        <svg className="hero-accent-ticks" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 15L11 4" stroke="#10110E" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 19L25 10" stroke="#10110E" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 25L27 22" stroke="#10110E" strokeWidth="2.4" strokeLinecap="round" />
        </svg>

        <div className="browser-window">
          <div className="browser-chrome">
            <span className="browser-dot browser-dot--red" />
            <span className="browser-dot browser-dot--yellow" />
            <span className="browser-dot browser-dot--green" />
            <div className="browser-address" />
          </div>
          <div className="browser-page">
            <div className="flex items-center justify-between">
              <span className="font-display text-[0.65rem] font-bold tracking-[-0.03em] text-ink">PROFOLIO</span>
              <div className="flex gap-1.5">
                <div className="h-[3px] w-4 rounded-full bg-[#b5b5ac]" />
                <div className="h-[3px] w-4 rounded-full bg-[#b5b5ac]" />
                <div className="h-[3px] w-4 rounded-full bg-[#b5b5ac]" />
              </div>
            </div>
            <div className="mt-4 max-w-[210px]">
              <p className="text-[0.46rem] font-bold tracking-[0.14em] text-[#5c8d17]">DIGITAL STUDIO · CONCEPT</p>
              <p className="mt-2 font-display text-[1.5rem] font-semibold leading-[0.95] tracking-[-0.055em] text-ink sm:text-[1.68rem]">
                Make room<br />for your work.
              </p>
              <div className="mt-2.5 h-[1.5px] w-16 bg-[#d4d4cc]" />
            </div>
            <div className="browser-project-row">
              <div className="browser-art" />
              <div className="grid gap-2">
                <div className="browser-mini-card p-2.5">
                  <div className="h-1 w-10 rounded-full bg-[#6e7068]" />
                  <div className="mt-2 h-1 w-14 rounded-full bg-[#d8d8cf]" />
                  <div className="mt-1.5 h-1 w-9 rounded-full bg-[#e3e3db]" />
                </div>
                <div className="browser-mini-card p-2.5">
                  <div className="h-1 w-9 rounded-full bg-[#6e7068]" />
                  <div className="mt-2 h-1 w-12 rounded-full bg-[#d8d8cf]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ul className="hero-service-list" aria-label="Studio capabilities">
        <li>Website design</li>
        <li>UI/UX design</li>
        <li>Development</li>
      </ul>
    </div>
  );
}
