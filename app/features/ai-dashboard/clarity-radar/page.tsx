import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Clarity Radar: Detect Alignment Gaps Early | Efforti",
  description:
    "Identify unclear ownership and misunderstood instructions. Clarity Radar stops rework and execution drag by flagging ambiguity instantly.",
  openGraph: {
    title: "Clarity Radar: Detect Alignment Gaps Early | Efforti",
    description:
      "Identify unclear ownership and misunderstood instructions. Clarity Radar stops rework and execution drag by flagging ambiguity instantly.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/clarity-radar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clarity Radar: Detect Alignment Gaps Early | Efforti",
    description:
      "Identify unclear ownership and misunderstood instructions. Clarity Radar stops rework and execution drag by flagging ambiguity instantly.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="clarity-radar.json" />
  );
}
