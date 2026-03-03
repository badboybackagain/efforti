import type { Metadata } from "next";
import HeroSection from "@/sections/features/HeroSection";

import HowEffortiStackDifferent from "@/sections/features/HowEffortiStackDifferent";
import Outcomes from "@/sections/features/Outcomes";
import DownloadPlayBookCTA2 from "@/sections/homepage/DownloadPlayBookCTA2";
import BroadFeatures from "@/sections/features/BroadFeatures";

export const metadata: Metadata = {
  title: "Efforti AI Features: Real-Time Execution Intelligence",
  description:
    "Explore Efforti's AI features. From predictive dashboards to automated leadership layers, get the tools designed to align teams and accelerate execution.",
  openGraph: {
    title: "Efforti AI Features: Real-Time Execution Intelligence",
    description:
      "Explore Efforti's AI features. From predictive dashboards to automated leadership layers, get the tools designed to align teams and accelerate execution.",
    type: "website",
    url: "https://www.efforti.com/features",
  },
  twitter: {
    card: "summary_large_image",
    title: "Efforti AI Features: Real-Time Execution Intelligence",
    description:
      "Explore Efforti's AI features. From predictive dashboards to automated leadership layers, get the tools designed to align teams and accelerate execution.",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <BroadFeatures />
      <HowEffortiStackDifferent />
      <Outcomes />
      <div className="mt-28 mb-10">
        <DownloadPlayBookCTA2 />
      </div>
    </>
  );
}
