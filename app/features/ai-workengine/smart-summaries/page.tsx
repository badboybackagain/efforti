import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "AI Summaries: Instant Leadership Clarity | Efforti",
  description:
    "Get the meaning, not the noise. AI Summaries convert threads, updates, and blockers into concise, actionable leadership insights.",
  openGraph: {
    title: "AI Summaries: Instant Leadership Clarity | Efforti",
    description:
      "Get the meaning, not the noise. AI Summaries convert threads, updates, and blockers into concise, actionable leadership insights.",
    type: "website",
    url: "https://www.efforti.com/features/ai-workengine/ai-summaries",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Summaries: Instant Leadership Clarity | Efforti",
    description:
      "Get the meaning, not the noise. AI Summaries convert threads, updates, and blockers into concise, actionable leadership insights.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiWorkengineSubmodules" relativePath="smart-summaries.json" />
  );
}
