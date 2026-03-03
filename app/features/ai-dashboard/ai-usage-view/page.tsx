import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "AI Usage Dashboard: Track Adoption & Efficiency | Efforti",
  description:
    "Measure AI adoption across your organization. See which teams leverage AI effectively to accelerate execution and reduce manual work.",
  openGraph: {
    title: "AI Usage Dashboard: Track Adoption & Efficiency | Efforti",
    description:
      "Measure AI adoption across your organization. See which teams leverage AI effectively to accelerate execution and reduce manual work.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/ai-usage-view",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Usage Dashboard: Track Adoption & Efficiency | Efforti",
    description:
      "Measure AI adoption across your organization. See which teams leverage AI effectively to accelerate execution.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="ai-usage-view.json" />
  );
}
