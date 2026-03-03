import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Gap Analysis: Detect Missing Owners & Timelines",
  description:
    "Spot execution gaps instantly. Identify missing owners, unclear timelines, and incomplete info before they become delivery delays.",
  openGraph: {
    title: "Gap Analysis: Detect Missing Owners & Timelines",
    description:
      "Spot execution gaps instantly. Identify missing owners, unclear timelines, and incomplete info before they become delivery delays.",
    type: "website",
    url: "https://www.efforti.com/features/ai-workengine/gap-analysis",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gap Analysis: Detect Missing Owners & Timelines",
    description:
      "Spot execution gaps instantly. Identify missing owners, unclear timelines, and incomplete info before they become delivery delays.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiWorkengineSubmodules" relativePath="gap-analysis.json" />
  );
}
