import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "AI Agent Builder: Custom Leadership Intelligence",
  description:
    "Build custom AI agents on your real execution data. Answer leadership questions and surface patterns instantly without digging.",
  openGraph: {
    title: "AI Agent Builder: Custom Leadership Intelligence",
    description:
      "Build custom AI agents on your real execution data. Answer leadership questions and surface patterns instantly without digging.",
    type: "website",
    url: "https://www.efforti.com/features/ai-conversationhub/agent-creation",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agent Builder: Custom Leadership Intelligence",
    description:
      "Build custom AI agents on your real execution data. Answer leadership questions and surface patterns instantly without digging.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiConversationHubSubmodules" relativePath="agent-creation.json" />
  );
}
