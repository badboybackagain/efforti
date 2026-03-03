import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Alignment Radar: Track Priority Drift & Team Sync",
  description:
    "Visualize team alignment in real time. Detect priority drift and expectation gaps early to keep cross-functional execution on track.",
  openGraph: {
    title: "Alignment Radar: Track Priority Drift & Team Sync",
    description:
      "Visualize team alignment in real time. Detect priority drift and expectation gaps early to keep cross-functional execution on track.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/alignment-radar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alignment Radar: Track Priority Drift & Team Sync",
    description:
      "Visualize team alignment in real time. Detect priority drift and expectation gaps early to keep cross-functional execution on track.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="alignment-radar.json" />
  );
}
