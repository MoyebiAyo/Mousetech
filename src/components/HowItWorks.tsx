const steps = [
  {
    title: "Talk",
    description: "A 45-minute discovery call on your business, your goals and your audience. A real conversation, not a form.",
  },
  {
    title: "Build",
    description: "We design and develop in stages. You review and approve each one before we move on.",
  },
  {
    title: "Launch",
    description: "We test on every device, handle deployment and go live within the timeframe we agreed.",
  },
  {
    title: "Improve",
    description: "Updates, security patches and performance tuning, with one project manager who knows your project.",
  },
];

/** Four steps. Moves sideways while you scroll on large screens, stacks on small ones. */
export default function HowItWorks() {
  return (
    // GSAP wraps the pinned section in a spacer, so React needs its own parent node to remove.
    <div>
      <section id="how" data-sideways className="on-orange overflow-hidden bg-orange text-black">
        <div data-track className="flex flex-col lg:motion-safe:h-[100svh] lg:motion-safe:w-max lg:motion-safe:flex-row lg:motion-safe:items-stretch">
          <div className="flex items-end px-5 pb-6 pt-20 sm:px-8 lg:motion-safe:w-[62vw] lg:motion-safe:px-12 lg:motion-safe:pb-16">
            <h2 className="giant text-[clamp(4.6rem,15vw,16.5rem)]">Four steps to live</h2>
          </div>
          <ol className="flex flex-col lg:motion-safe:flex-row">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex items-end gap-5 overflow-hidden border-t-[3px] border-black px-5 py-8 sm:px-8 lg:motion-safe:w-[58vw] lg:motion-safe:gap-10 lg:motion-safe:border-l-[3px] lg:motion-safe:border-t-0 lg:motion-safe:px-12 lg:motion-safe:pb-16"
              >
                <span data-numeral aria-hidden="true" className="giant text-[38vw] leading-[0.74] lg:motion-reduce:text-[15vw] lg:motion-safe:text-[min(46vw,96svh)]">
                  {i + 1}
                </span>
                <div className="lg:motion-safe:pb-2">
                  <h3 className="giant text-[clamp(2.8rem,6.4vw,7rem)]">{step.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-lead font-medium">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
