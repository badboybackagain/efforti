import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Meeting Insights: Turn Conversations into Action Items",
  description:
    "Convert meeting discussions into trackable execution intelligence. Extract decisions, risks, and ownership automatically with Efforti.",
  openGraph: {
    title: "Meeting Insights: Turn Conversations into Action Items",
    description:
      "Convert meeting discussions into trackable execution intelligence. Extract decisions, risks, and ownership automatically with Efforti.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards/meeting-insights",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meeting Insights: Turn Conversations into Action Items",
    description:
      "Convert meeting discussions into trackable execution intelligence. Extract decisions, risks, and ownership automatically.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiDashboardSubmodules" relativePath="meeting-insights.json" />
  );
}
