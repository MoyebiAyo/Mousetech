import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ClientIntakeForm from "./ClientIntakeForm";

export const metadata: Metadata = {
  title: "Client Website Intake Form",
  description:
    "Complete the MouseTech client intake form before your website project kickoff. Share goals, content needs, design preferences, timeline, and budget.",
  alternates: { canonical: "/client-intake" },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Client Website Intake Form | MouseTech",
    description:
      "Share project details with MouseTech before kickoff so we can plan your website clearly.",
    url: "/client-intake",
    type: "website",
  },
};

export default function ClientIntakePage() {
  return (
    <>
      <PageHeader
        quiet
        title="Client intake"
        intro="Fill this in before your project kickoff so we understand your goals, content, design direction, timeline and budget."
      />
      <div id="intake-form" className="scroll-mt-[-1px] lg:-scroll-mt-8">
        <ClientIntakeForm />
      </div>
    </>
  );
}
