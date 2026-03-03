import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Onboarding Process: AI-Guided Team Alignment | Efforti",
  description:
    "Accelerate ramp-up time. Generate personalized, role-based onboarding guides automatically using real-time organizational knowledge.",
  openGraph: {
    title: "Onboarding Process: AI-Guided Team Alignment | Efforti",
    description:
      "Accelerate ramp-up time. Generate personalized, role-based onboarding guides automatically using real-time organizational knowledge.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/onboarding-process",
  },
  twitter: {
    card: "summary_large_image",
    title: "Onboarding Process: AI-Guided Team Alignment | Efforti",
    description:
      "Accelerate ramp-up time. Generate personalized, role-based onboarding guides automatically using real-time organizational knowledge.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="onboarding-process.json" />
  );
}
