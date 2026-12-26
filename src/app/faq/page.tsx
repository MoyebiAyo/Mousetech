import CTABanner from "@/components/CTABanner";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { faqSchema } from "@/lib/site";

const faqCategories = [
  {
    category: "General",
    faqs: [
      { q: "What is MouseTech?", a: "MouseTech is a software solutions company based in Nigeria. We specialize in web development, mobile app development, custom software solutions, and UI/UX design for businesses, organizations, and individuals." },
      { q: "Where are you located?", a: "We're based in Abuja, Nigeria, but we serve clients across Nigeria and internationally. All our services can be delivered remotely." },
      { q: "What industries do you work with?", a: "We work with businesses of all sizes across various industries including retail, healthcare, education, finance, entertainment, and more." },
      { q: "Do you offer free consultations?", a: "Yes! We offer free initial consultations to understand your project requirements and provide recommendations." },
    ],
  },
  {
    category: "Services and pricing",
    faqs: [
      { q: "How much does a website cost?", a: "Website costs vary based on complexity. Starter websites start at ₦150,000, growth websites at ₦400,000, and advanced e-commerce builds at ₦700,000+. Contact us for a detailed quote." },
      { q: "How long does it take to build a website?", a: "A website takes 3–7 days to build. We'll confirm the exact date during your consultation." },
      { q: "Do you offer payment plans?", a: "Yes, we offer flexible payment plans. Typically, we require 50% upfront and 50% upon completion, but we can customize this based on your needs." },
      { q: "What technologies do you use?", a: "We use modern technologies like Next.js, React, React Native, Flutter, Node.js, and various cloud platforms depending on project requirements." },
      { q: "Can you redesign my existing website?", a: "Absolutely! We can redesign and modernize your existing website while preserving your content and improving performance." },
    ],
  },
  {
    category: "Mobile apps",
    faqs: [
      { q: "Do you build both iOS and Android apps?", a: "Yes! We build cross-platform apps that work on both iOS and Android using technologies like React Native and Flutter." },
      { q: "How much does a mobile app cost?", a: "Mobile app costs vary widely. Simple apps start at ₦500,000, while complex apps can range from ₦1,000,000 to ₦5,000,000+ depending on features." },
      { q: "Will you help publish my app?", a: "Yes, we handle the entire app store submission process for both Apple App Store and Google Play Store." },
      { q: "How long does app development take?", a: "Simple apps take 2-3 months, while complex apps can take 4-6 months or more." },
    ],
  },
  {
    category: "Support and maintenance",
    faqs: [
      { q: "Do you provide ongoing support?", a: "Yes! All our packages include free support (1-6 months depending on package). After that, we offer affordable maintenance plans." },
      { q: "What if I need changes after launch?", a: "We offer hourly support and monthly retainer packages for ongoing updates and improvements." },
      { q: "How do I contact support?", a: "You can reach us via WhatsApp at +234-807-893-3943, email at hello@mousetech.app, or through our client intake form." },
      { q: "What are your support hours?", a: "Our support hours are Monday-Friday, 9AM-6PM WAT. Emergency support is available for critical issues." },
    ],
  },
  {
    category: "Process and communication",
    faqs: [
      { q: "What is your development process?", a: "Our process includes: discovery and planning, design, development, testing, launch, then ongoing support." },
      { q: "How will we communicate during the project?", a: "We use WhatsApp, email, and video calls. You'll have a dedicated project manager who keeps you updated throughout." },
      { q: "Can I see progress during development?", a: "Absolutely! We provide regular updates and demos throughout the development process." },
      { q: "What if I'm not satisfied with the result?", a: "We work iteratively and get your feedback at every stage. We won't consider the project complete until you're 100% satisfied." },
    ],
  },
];

const anchor = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-");

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqCategories.flatMap((category) => category.faqs))} />
      <PageHeader
        title="Questions"
        intro="Frequently asked questions, with straight answers on our services, pricing and process."
      />

      <div className="band">
        <div className="shell grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
          <nav aria-label="Question topics" className="max-lg:sticky max-lg:top-0 max-lg:z-20 max-lg:-mx-5 max-lg:bg-black max-lg:py-3 sm:max-lg:-mx-8 lg:sticky lg:top-32 lg:self-start">
            <ul className="swipe px-5 sm:px-8 lg:block lg:space-y-3 lg:px-0">
              {faqCategories.map(({ category }) => (
                <li key={category}>
                  <a href={`#${anchor(category)}`} className="link max-lg:inline-flex max-lg:min-h-[46px] max-lg:items-center max-lg:whitespace-nowrap max-lg:rounded-full max-lg:border-2 max-lg:border-edge max-lg:px-5 max-lg:no-underline">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {faqCategories.map(({ category, faqs }) => (
              <section key={category} id={anchor(category)}>
                <h2 className="mb-6 head">{category}</h2>
                <FaqList faqs={faqs} />
              </section>
            ))}
          </div>
        </div>
      </div>

      <CTABanner
        title="Ask us."
        body="Ask us directly. Support hours are Monday to Friday, 9AM to 6PM WAT."
        message="Hi MouseTech! I have a question."
      />
    </>
  );
}
