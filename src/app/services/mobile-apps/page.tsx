import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "Mobile App Development in Nigeria: iOS and Android",
  description: "Professional mobile app development services in Nigeria. Native and cross-platform apps for iOS and Android devices.",
  keywords: ["mobile app development Nigeria", "iOS app development", "Android app development", "React Native", "Flutter"],
};

export default function MobileAppsPage() {
  return (
    <ServiceLanding
      title="Mobile app development"
      intro="iOS and Android apps that feel quick, work reliably and get all the way into the app stores."
      message="Hi MouseTech! I'm interested in mobile app development."
      action="Talk about your app"
      offer={{
        title: "What you get",
        items: [
          { title: "Cross-platform", body: "One codebase for both iOS and Android." },
          { title: "Native performance", body: "Smooth, native-like experiences on every device." },
          { title: "Offline capability", body: "Apps that keep working without an internet connection." },
          { title: "Secure and reliable", body: "Enterprise-grade security features." },
          { title: "Fast deployment", body: "A short path from idea to app in people's hands." },
          { title: "App store support", body: "We handle App Store and Play Store submission." },
        ],
      }}
      closing={{ title: "Have an app in mind?", body: "Tell us the idea and we'll help you shape it into something your users will love." }}
    />
  );
}
