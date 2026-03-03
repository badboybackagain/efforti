import type { Metadata } from "next";
import FeaturePageClient from "@/components/tina/FeaturePageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "ConversationHub: AI Assistant for Leadership Insights",
  description:
    "Turn questions into answers. An intelligent conversation layer that interprets work context and delivers instant execution insights.",
  openGraph: {
    title: "ConversationHub: AI Assistant for Leadership Insights",
    description:
      "Turn questions into answers. An intelligent conversation layer that interprets work context and delivers instant execution insights.",
    type: "website",
    url: "https://www.efforti.com/features/ai-conversationhub",
  },
  twitter: {
    card: "summary_large_image",
    title: "ConversationHub: AI Assistant for Leadership Insights",
    description:
      "Turn questions into answers. An intelligent conversation layer that interprets work context and delivers instant execution insights.",
  },
};

export default async function Home() {
  const { data, query, variables } = await (client as any).queries.aiConversationHub(
    {
      relativePath: "index.json",
    }
  );
  return (
    <FeaturePageClient
      data={data}
      query={query}
      variables={variables}
      collectionKey="aiConversationHub"
    />
  );
}
