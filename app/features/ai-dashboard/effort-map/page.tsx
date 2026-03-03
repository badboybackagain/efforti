import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Effort Map: Real-Time Workload & Effort Visualization",
  description:
    "Visualize team effort and workload distribution in real time. Spot overloads, priority drift, and execution risks before they slow delivery.",
  openGraph: {
    title: "Effort Map: Real-Time Workload & Effort Visualization",
    description:
      "Visualize team effort and workload distribution in real time. Spot overloads, priority drift, and execution risks before they slow delivery.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/effort-map",
  },
  twitter: {
    card: "summary_large_image",
    title: "Effort Map: Real-Time Workload & Effort Visualization",
    description:
      "Visualize team effort and workload distribution in real time. Spot overloads, priority drift, and execution risks early.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="effort-map.json" />
  );
}
