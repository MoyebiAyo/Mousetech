const words = ["Websites", "Mobile apps", "Online stores", "Dashboards", "Booking", "Payments", "SEO", "Hosting"];

function Strip({ className, reverse }: { className: string; reverse?: boolean }) {
  const run = [...words, ...words];
  return (
    <div className={`absolute left-[-6vw] w-[112vw] overflow-hidden py-3 lg:py-4 ${className}`}>
      <div className={`ticker ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {run.map((word, i) => (
              <span key={i} className="giant flex items-center whitespace-nowrap text-[clamp(1.7rem,3.4vw,3.4rem)] leading-none">
                {word}
                <svg viewBox="0 0 24 32" className="mx-6 h-[0.7em] w-auto lg:mx-9" fill="currentColor">
                  <path d="M1 1v24l6.5-5.5L12 30l4.5-2-4.5-9.5H21z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two crossed tapes listing what we make. Decorative: the services are listed properly further down. */
export default function Tickers() {
  return (
    <div aria-hidden="true" className="relative z-10 h-[190px] overflow-x-clip lg:h-[280px]">
      <Strip className="top-[62px] rotate-[3deg] bg-bone text-black lg:top-[96px]" reverse />
      <Strip className="top-[62px] -rotate-[2.5deg] bg-orange text-black lg:top-[96px]" />
    </div>
  );
}
