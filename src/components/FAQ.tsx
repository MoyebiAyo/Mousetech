import Link from "next/link";
import FaqList from "@/components/ui/FaqList";
import SectionHeader from "@/components/ui/SectionHeader";

const faqs = [
  {
    q: "Do I own my website or software?",
    a: "Yes. Your domain, code, content and all assets are 100% yours. If you ever decide to leave, we provide a full export of everything.",
  },
  {
    q: "What does “unlimited updates” mean?",
    a: "You can request text changes, feature additions, content updates or bug fixes as often as you need. We handle each request within 1–2 business days, usually faster.",
  },
  {
    q: "How fast will my project be completed?",
    a: "Most websites launch within 7–14 business days from the discovery call. Mobile apps and custom software may take 3–8 weeks depending on complexity. We give you a clear timeline before starting.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Our maintenance plans can be cancelled at any time with 30 days’ notice and no penalties.",
  },
  {
    q: "What if I already have a website or app?",
    a: "We can migrate and redesign it, or maintain and improve what you already have. During the discovery call we’ll audit your current setup and recommend the most cost-effective path forward.",
  },
  {
    q: "Do you offer e-commerce support?",
    a: "Yes, on Growth and Enterprise plans. We build and manage full e-commerce systems including multiple payment gateways, inventory management, order tracking and sales reporting.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="band border-t border-edge">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <SectionHeader title="Common questions, honest answers." />
          <p className="mt-6">
            <Link href="/faq" className="link">
              Read every question
            </Link>
          </p>
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
