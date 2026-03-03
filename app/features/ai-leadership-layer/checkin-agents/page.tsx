import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "AI Check-In Agents: Automated Team Updates | Efforti",
  description:
    "Automate daily and weekly check-ins. Collect structured updates, detect blockers, and gain leadership visibility without chasing teams.",
  openGraph: {
    title: "AI Check-In Agents: Automated Team Updates | Efforti",
    description:
      "Automate daily and weekly check-ins. Collect structured updates, detect blockers, and gain leadership visibility without chasing teams.",
    type: "website",
    url: "https://www.efforti.com/features/ai-leadership-layer/checkin-agents",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Check-In Agents: Automated Team Updates | Efforti",
    description:
      "Automate daily and weekly check-ins. Collect structured updates, detect blockers, and gain leadership visibility without chasing teams.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiLeadershipLayerSubmodules" relativePath="checkin-agents.json" />
  );
}
