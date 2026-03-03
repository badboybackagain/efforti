import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Suggestion Feed: Predictive Leadership Recommendations",
  description:
    "Receive proactive guidance. The Suggestion Feed spots weak signals and recommends actions to fix blockers and improve alignment.",
  openGraph: {
    title: "Suggestion Feed: Predictive Leadership Recommendations",
    description:
      "Receive proactive guidance. The Suggestion Feed spots weak signals and recommends actions to fix blockers and improve alignment.",
    type: "website",
    url: "https://www.efforti.com/features/ai-conversationhub/suggestion-feed",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suggestion Feed: Predictive Leadership Recommendations",
    description:
      "Receive proactive guidance. The Suggestion Feed spots weak signals and recommends actions to fix blockers and improve alignment.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiConversationHubSubmodules" relativePath="suggestion-feed.json" />
  );
}
