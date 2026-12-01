import type { Metadata } from "next";

import {
  BeforeYouJoin,
  Closing,
  Faq,
  Features,
  Hero,
  Journey,
  PLATFORM_NAME,
} from "@/features/landing";

export const metadata: Metadata = {
  title: PLATFORM_NAME,
  description:
    "UMT ACM's hackathon platform. Form your team, submit your project and see the results in one place.",
};

export default function LandingPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Journey />
      <Features />
      <BeforeYouJoin />
      <Faq />
      <Closing />
    </main>
  );
}
