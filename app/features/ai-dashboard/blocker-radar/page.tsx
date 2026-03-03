import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Blocker Radar: AI Detection for Execution Bottlenecks",
  description:
    "Detect hidden blockers and dependencies early. Efforti's Blocker Radar prevents delays by surfacing risks across people, tasks, and priorities.",
  openGraph: {
    title: "Blocker Radar: AI Detection for Execution Bottlenecks",
    description:
      "Detect hidden blockers and dependencies early. Efforti's Blocker Radar prevents delays by surfacing risks across people, tasks, and priorities.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/blocker-radar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blocker Radar: AI Detection for Execution Bottlenecks",
    description:
      "Detect hidden blockers and dependencies early. Efforti's Blocker Radar prevents delays by surfacing risks across people, tasks, and priorities.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="blocker-radar.json" />
  );
}
