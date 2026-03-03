import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "CFO View: Financial Intelligence for Team Execution",
  description:
    "Gain financial visibility into operational efficiency. Link execution health to cost risks, productivity patterns, and delivery reliability.",
  openGraph: {
    title: "CFO View: Financial Intelligence for Team Execution",
    description:
      "Gain financial visibility into operational efficiency. Link execution health to cost risks, productivity patterns, and delivery reliability.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/cfo-view",
  },
  twitter: {
    card: "summary_large_image",
    title: "CFO View: Financial Intelligence for Team Execution",
    description:
      "Gain financial visibility into operational efficiency. Link execution health to cost risks, productivity patterns, and delivery reliability.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="cfo-view.json" />
  );
}
