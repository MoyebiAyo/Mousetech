import type { Metadata } from "next";
import Image from "next/image";
import CTABanner from "@/components/CTABanner";
import ButtonLink from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import RowList from "@/components/ui/RowList";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mouse Technologies is a Nigerian software company founded in 2025. Meet the founder and see what we value and where we're heading.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Passion", body: "We love what we do, and it shows in every project we deliver." },
  { title: "Excellence", body: "Good enough is never enough, in every line of code and every pixel we place." },
  { title: "Innovation", body: "We adopt new technology when it gives you a competitive edge." },
  { title: "Partnership", body: "We don't just build projects, we build relationships. Your success is our success." },
];

const timeline = [
  {
    year: "2025",
    title: "The beginning",
    body: "Mouse Technologies is founded to help businesses and organisations thrive in the digital age.",
  },
  {
    year: "2026",
    title: "Growing the team",
    body: "A stronger focus on performance-first sites, product work and AI-aware development.",
  },
  {
    year: "2027",
    title: "Next: AI and analytics",
    body: "Bringing AI integration and advanced analytics to the businesses we work with.",
  },
  {
    year: "2028",
    title: "Then: wider reach",
    body: "Aiming to be recognised as a leading tech agency in Nigeria, with clients across many states.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Who we are"
        intro="A Nigerian team that builds software properly. Mouse Technologies helps businesses and organisations do more online, through careful design and solid engineering."
      >
        <ButtonLink href="/portfolio">See our work</ButtonLink>
        <ButtonLink href="/services" variant="secondary">
          Our services
        </ButtonLink>
      </PageHeader>

      <section className="band">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <figure className="max-sm:-mx-5 max-sm:-mt-16 max-sm:[&>figcaption]:px-5">
            <Image
              src="/profile-picture.jpeg"
              alt="Ayodele Moyebi, founder of Mouse Technologies"
              width={816}
              height={1232}
              sizes="(max-width: 1024px) 92vw, 460px"
              className="aspect-[4/5] w-full object-cover object-top sm:rounded-2xl"
            />
            <figcaption className="mt-4">
              <span className="block font-extrabold">Ayodele Moyebi</span>
              <span className="text-ash">Founder</span>
            </figcaption>
          </figure>
          <div className="space-y-12">
            <div>
              <h2 className="head">Our mission</h2>
              <p className="mt-4 max-w-[58ch] text-lead text-ash">
                To give businesses and organisations digital tools that drive growth, improve efficiency and connect them
                with their customers. We believe technology should be accessible, powerful and beautiful.
              </p>
            </div>
            <div>
              <h2 className="head">Our vision</h2>
              <p className="mt-4 max-w-[58ch] text-lead text-ash">
                To be the leading technology partner for organisations across Nigeria and beyond, known for innovation,
                reliability and commitment to client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band border-t border-edge">
        <div className="shell space-y-10 lg:space-y-14">
          <SectionHeader title="What we value" />
          <RowList rows={values} />
        </div>
      </section>

      <section className="band bg-coal">
        <div className="shell">
          <SectionHeader title="Where we've been, and where we're heading" />
          <ol className="mt-9 grid gap-y-0 sm:mt-12 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {timeline.map((item) => (
              <li key={item.year} className="border-l-[6px] border-orange pb-8 pl-5 last:pb-0 sm:border-l-0 sm:border-t-[6px] sm:pb-0 sm:pl-0 sm:pt-5">
                <p className="text-4xl font-black tracking-tight text-orange">{item.year}</p>
                <h3 className="mt-3 text-xl font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-ash">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner
        title="Let’s click."
        message="Hi Mouse Tech! I'm ready to bring my vision to life. Can we discuss my project?"
      />
    </>
  );
}
