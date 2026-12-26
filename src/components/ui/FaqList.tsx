import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

/** Native accordion, so answers work without JavaScript and stay searchable. */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-edge">
      {faqs.map((faq) => (
        <details key={faq.q} className="faq-row border-b border-edge">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-xl font-bold leading-snug sm:text-2xl text-bone hover:text-orange">
            {faq.q}
            <Plus aria-hidden="true" className="faq-mark h-8 w-8 flex-shrink-0 text-orange transition-transform duration-200" strokeWidth={2.5} />
          </summary>
          <p className="max-w-[62ch] pb-6 text-ash">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
