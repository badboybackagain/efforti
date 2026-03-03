import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Daily Pulse: Real-Time Team Progress Dashboard | Efforti",
  description:
    "Get a real-time snapshot of organizational execution. Daily Pulse shows progress, effort, risks, and alignment instantly without manual check-ins.",
  openGraph: {
    title: "Daily Pulse: Real-Time Team Progress Dashboard | Efforti",
    description:
      "Get a real-time snapshot of organizational execution. Daily Pulse shows progress, effort, risks, and alignment instantly without manual check-ins.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/daily-pulse",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daily Pulse: Real-Time Team Progress Dashboard | Efforti",
    description:
      "Get a real-time snapshot of organizational execution. Daily Pulse shows progress, effort, risks, and alignment instantly.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="daily-pulse.json" />
  );
}
