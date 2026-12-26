import Image from "next/image";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PaymentDetails from "@/components/PaymentDetails";
import PlanTable from "@/components/PlanTable";
import ButtonLink from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import SectionHeader from "@/components/ui/SectionHeader";
import PosterTitle, { posterVars } from "@/components/ui/PosterTitle";
import WorkImage from "@/components/ui/WorkImage";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import {
  VIBECODE_WHATSAPP_MESSAGE,
  VIBECODE_WHATSAPP_URL,
  formatClassDatesLabel,
  formatEarlyBirdWindowLabel,
  formatRegularWindowLabel,
  isEarlyBirdActive,
  isRegistrationOpen,
} from "@/data/vibecode";
import { whatsapp } from "@/lib/site";

const outcomes = [
  "Build your own startup like a pro developer",
  "Build websites without AI slop",
  "Gain real experience to work as a developer",
  "Build frontends and backends with AI",
  "Build platforms, not just websites",
];

const nextClassMessage = "Hi MouseTech! Please let me know when the next Vibecode masterclass opens.";

export default function VibecodeLanding() {
  const open = isRegistrationOpen();
  const earlyBird = isEarlyBirdActive();
  const shipped = ["eventpass", "praise-okwuchi-portfolio"].map((slug) => getCaseStudyBySlug(slug)!);

  const tickets = [
    {
      name: "Early bird",
      price: "₦7,000",
      description: `Pay between ${formatEarlyBirdWindowLabel()} and save ₦3,000.`,
      popular: earlyBird,
    },
    {
      name: "Regular",
      price: "₦10,000",
      description: `Pay between ${formatRegularWindowLabel()}. Same access.`,
      popular: !earlyBird,
    },
  ].map((ticket) => ({
    ...ticket,
    badge: "Available now",
    features: ["All 5 days of live sessions", "Google Meet access"],
    cta: "Register on WhatsApp",
    message: VIBECODE_WHATSAPP_MESSAGE,
  }));

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="glow absolute inset-0 -z-10" />
        <div className="shell grid items-end gap-10 pb-16 pt-24 lg:pt-32 lg:min-h-[100svh] lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:pb-20">
          <div>
            <div className="vibecode-title" style={posterVars("Vibecode like a pro dev.")}>
              <PosterTitle title="Vibecode like a pro dev." />
            </div>
            <p className="mt-6 max-w-xl text-lead">
              A 5-day hands-on masterclass, live on Google Meet, for aspiring developers who want to build and ship real
              products with AI. No experience required.
            </p>
            {open ? (
              <>
                <p className="mt-6 text-2xl font-extrabold tracking-tight">{formatClassDatesLabel()}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={VIBECODE_WHATSAPP_URL}>
                    Register on WhatsApp
                  </ButtonLink>
                  <ButtonLink href="#pricing" variant="secondary">
                    See dates and pricing
                  </ButtonLink>
                </div>
              </>
            ) : (
              <>
                <p className="mt-6 max-w-xl text-xl font-extrabold tracking-tight">
                  Registration for the {formatClassDatesLabel()} class has closed. Message us to hear when the next one opens.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={whatsapp(nextClassMessage)}>
                    Ask about the next class
                  </ButtonLink>
                </div>
              </>
            )}
          </div>
          <Image
            src="/vibecode-flyer.png"
            alt={`Flyer for the Vibecode masterclass with Ayodele, ${formatClassDatesLabel()}`}
            width={853}
            height={1024}
            priority
            sizes="(max-width: 1024px) 92vw, 420px"
            className="mx-auto w-full max-w-[420px] rounded-2xl"
          />
        </div>
      </section>

      <section id="outcomes" className="band">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeader title="From idea to shipped product.">
            Real building and real workflows, so you finish with something you can show.
          </SectionHeader>
          <CheckList items={outcomes} className="text-xl font-bold [&>li]:border-b [&>li]:border-edge [&>li]:pb-4" />
        </div>
      </section>

      {open ? (
        <>
          <section id="pricing" className="band border-t border-edge">
            <div className="shell">
              <SectionHeader title="Dates and pricing" className="mb-12">
                {formatClassDatesLabel()}, 5 days on Google Meet. You get the link after registration.
              </SectionHeader>
              <div className="max-w-4xl [&>div]:lg:grid-cols-2">
                <PlanTable plans={tickets} />
              </div>
            </div>
          </section>

          <section id="payment" className="band bg-coal">
            <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
              <div>
                <SectionHeader title="Pay by transfer" />
                <ol className="mt-6 max-w-lg list-decimal space-y-4 pl-6 text-lead text-ash marker:font-extrabold marker:text-orange">
                  <li>
                    Pay into the OPAY account. Use <strong className="text-bone">VIBECODE</strong> and your name as the
                    reference if your bank allows it.
                  </li>
                  <li>
                    On WhatsApp (0807 893 3943), attach your receipt and send a message that starts with{" "}
                    <strong className="text-bone">VIBECODE</strong> and your full name.
                  </li>
                </ol>
                <p className="mt-6 max-w-lg text-ash">We only take proof of payment on WhatsApp, never on this site.</p>
                <ButtonLink href={VIBECODE_WHATSAPP_URL} variant="secondary" className="mt-8">
                  Send proof on WhatsApp
                </ButtonLink>
              </div>
              <PaymentDetails />
            </div>
          </section>
        </>
      ) : null}

      <section id="instructor" className="band border-t border-edge">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Image
            src="/profile-picture.jpeg"
            alt="Ayodele Oluwasegun Moyebi"
            width={816}
            height={1232}
            sizes="(max-width: 1024px) 92vw, 460px"
            className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
          />
          <div>
            <h2 className="head">Your instructor, Ayodele</h2>
            <div className="mt-5 max-w-[58ch] space-y-5 text-lead text-ash">
              <p>
                I run Mouse Technologies as a hands-on developer, not a slide-only coach. My day job is shipping
                production software with Next.js, React and TypeScript, the same tools you&apos;ll use in this
                masterclass.
              </p>
              <p>
                I care about clear UX, fast shipping and code you&apos;re proud to show, with AI as a lever and not a
                crutch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="highlights" className="band border-t border-edge">
        <div className="shell">
          <SectionHeader title="Things we've shipped" />
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {shipped.map((study) => (
              <li key={study.slug}>
                <WorkImage study={study} sizes="(max-width: 768px) 92vw, 572px" />
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight">{study.title}</h3>
                <p className="mt-2 text-ash">{study.summary}</p>
                <Link href={`/portfolio/${study.slug}`} className="link mt-4 inline-block">
                  See the project<span className="sr-only">: {study.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {open ? (
        <CTABanner
          title="Ready to ship like a pro?"
          body="Pay by transfer, then send your receipt on WhatsApp with VIBECODE and your full name. We'll confirm your seat and the Meet link."
          message={VIBECODE_WHATSAPP_MESSAGE}
          secondary={{ label: "See dates and pricing", href: "#pricing" }}
        />
      ) : (
        <CTABanner
          title="Want a seat next time?"
          body="Send us a message and we'll tell you as soon as dates for the next masterclass are set."
          message={nextClassMessage}
          secondary={{ label: "About Mouse Technologies", href: "/about" }}
        />
      )}
    </>
  );
}
