const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl =
  configuredSiteUrl && /^https?:\/\//i.test(configuredSiteUrl)
    ? configuredSiteUrl.replace(/\/$/, "")
    : "https://mousetech.app";

export const EMAIL = "hello@mousetech.app";
export const PHONE_LABEL = "+234 807 893 3943";
export const PHONE_HREF = "tel:+2348078933943";

/** WhatsApp chat link with an optional pre-filled message. */
export function whatsapp(message?: string) {
  const base = "https://wa.me/2348078933943";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function faqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
