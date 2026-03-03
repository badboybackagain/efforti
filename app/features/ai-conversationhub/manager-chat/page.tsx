import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Manager Chat: Real-Time Team Health Insights | Efforti",
  description:
    "Your always-on managerial assistant. Get instant clarity on team workloads, risks, and performance patterns to lead with confidence.",
  openGraph: {
    title: "Manager Chat: Real-Time Team Health Insights | Efforti",
    description:
      "Your always-on managerial assistant. Get instant clarity on team workloads, risks, and performance patterns to lead with confidence.",
    type: "website",
    url: "https://www.efforti.com/features/ai-conversationhub/manager-chat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manager Chat: Real-Time Team Health Insights | Efforti",
    description:
      "Your always-on managerial assistant. Get instant clarity on team workloads, risks, and performance patterns to lead with confidence.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiConversationHubSubmodules" relativePath="manager-chat.json" />
  );
}
