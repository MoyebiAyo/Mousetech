import Hero from "@/components/Hero";
import Tickers from "@/components/Tickers";
import Statement from "@/components/Statement";
import WorkStack from "@/components/WorkStack";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Tickers />
      <Statement />
      <WorkStack />
      <Services />
      <HowItWorks />
      <Testimonials />
      <Founder />
      <Pricing />
      <FAQ />
      <CTABanner />
    </>
  );
}
