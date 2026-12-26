import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { EMAIL, PHONE_HREF, PHONE_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "MouseTech's terms of service outlining the terms and conditions for using our services.",
};

export default function TermsOfService() {
  return (
    <>
      <PageHeader quiet title="Terms" intro="Our terms of service. Last updated: April 24, 2026" />
      <div className="band">
        <div className="shell">
          <div className="max-w-[68ch] space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">1. Acceptance of Terms</h2>
              <p className="mt-3 text-ash">By accessing and using MouseTech&apos;s services, you accept and agree to be bound by these Terms of Service.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">2. Services Description</h2>
              <p className="mt-3 text-ash">MouseTech provides web development, mobile app development, custom software solutions, and related services as described on our website.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">3. Payment Terms</h2>
              <p className="mt-3 text-ash">Payment terms are as agreed upon in individual project contracts. Typically, 50% is required upfront before work begins, with the remaining 50% due upon project completion.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">4. Project Timeline</h2>
              <p className="mt-3 text-ash">Project timelines are estimates and may vary based on project complexity, client feedback speed, and scope changes. We commit to delivering quality work within agreed timeframes.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">5. Intellectual Property</h2>
              <p className="mt-3 text-ash">Upon full payment, clients receive ownership of the final deliverables. MouseTech retains the right to showcase completed work in our portfolio unless otherwise agreed.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">6. Revisions &amp; Changes</h2>
              <p className="mt-3 text-ash">Each project includes a specified number of revision rounds. Additional revisions beyond the agreed scope may incur extra charges.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">7. Warranty &amp; Support</h2>
              <p className="mt-3 text-ash">We provide free support for the duration specified in your package (1-6 months). This covers bug fixes and minor adjustments, not new features.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">8. Limitation of Liability</h2>
              <p className="mt-3 text-ash">MouseTech shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our services.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">9. Termination</h2>
              <p className="mt-3 text-ash">Either party may terminate the project with written notice. Clients are responsible for payment for work completed up to the termination date.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">10. Governing Law</h2>
              <p className="mt-3 text-ash">These terms are governed by the laws of the Federal Republic of Nigeria.</p>
            </section>
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight">11. Contact Information</h2>
              <p className="mt-3 text-ash">For questions about these Terms, please contact us:</p>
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
