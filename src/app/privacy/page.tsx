import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { EMAIL, PHONE_HREF, PHONE_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MouseTech's privacy policy outlining how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader quiet title="Privacy" intro="Our privacy policy. Last updated: April 24, 2026" />
      <div className="band">
        <div className="shell">
          <div className="max-w-[68ch] space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">1. Information We Collect</h2>
              <p className="mt-3 text-ash">We collect information you provide directly, including name, email address, phone number, and project details when you contact us or use our services.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">2. How We Use Your Information</h2>
              <p className="mt-3 text-ash">We use your information to provide services, communicate with you, improve our website, and comply with legal obligations.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">3. Information Sharing</h2>
              <p className="mt-3 text-ash">We do not sell or rent your personal information. We may share data with trusted service providers who assist in operating our website, conducting our business, or servicing you.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">4. Data Security</h2>
              <p className="mt-3 text-ash">We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">5. Cookies</h2>
              <p className="mt-3 text-ash">Our website uses cookies to enhance user experience, analyze site usage, and enable certain functionalities.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">6. Third-Party Links</h2>
              <p className="mt-3 text-ash">Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">7. Your Rights</h2>
              <p className="mt-3 text-ash">You have the right to access, correct, or delete your personal information. Contact us at hello@mousetech.app to exercise these rights.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">8. Contact Us</h2>
              <p className="mt-3 text-ash">If you have questions about this Privacy Policy, please contact us at:</p>
              <p className="mt-3 text-ash">
              Email: <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
              <br />
              Phone: <a href={PHONE_HREF} className="link">{PHONE_LABEL}</a>
            </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
