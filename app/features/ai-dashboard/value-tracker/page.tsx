import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Value Tracker: Measure Execution Impact & ROI | Efforti",
  description:
    "Connect daily execution to business outcomes. See which workstreams drive real value and which drain effort with the Value Tracker.",
  openGraph: {
    title: "Value Tracker: Measure Execution Impact & ROI | Efforti",
    description:
      "Connect daily execution to business outcomes. See which workstreams drive real value and which drain effort with the Value Tracker.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/value-tracker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Value Tracker: Measure Execution Impact & ROI | Efforti",
    description:
      "Connect daily execution to business outcomes. See which workstreams drive real value and which drain effort with the Value Tracker.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="value-tracker.json" />
  );
}
