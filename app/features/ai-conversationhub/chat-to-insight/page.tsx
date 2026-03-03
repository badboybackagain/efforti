import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Chat-to-Insight: Instant Operational Answers | Efforti",
  description:
    "Ask natural questions, get data-backed answers. Chat-to-Insight pulls real execution signals to solve blockers and clarify risks instantly.",
  openGraph: {
    title: "Chat-to-Insight: Instant Operational Answers | Efforti",
    description:
      "Ask natural questions, get data-backed answers. Chat-to-Insight pulls real execution signals to solve blockers and clarify risks instantly.",
    type: "website",
    url: "https://www.efforti.com/features/ai-conversationhub/chat-to-insight",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chat-to-Insight: Instant Operational Answers | Efforti",
    description:
      "Ask natural questions, get data-backed answers. Chat-to-Insight pulls real execution signals to solve blockers and clarify risks instantly.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiConversationHubSubmodules" relativePath="chat-to-insight.json" />
  );
}
