import type { Metadata } from "next";
import FeaturePageClient from "@/components/tina/FeaturePageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "KnowledgeHub: AI Organizational Memory & Intelligence",
  description:
    "Centralize and understand organizational knowledge. Sync documents, insights, and decisions into one always-updated intelligence layer.",
  openGraph: {
    title: "KnowledgeHub: AI Organizational Memory & Intelligence",
    description:
      "Centralize and understand organizational knowledge. Sync documents, insights, and decisions into one always-updated intelligence layer.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub",
  },
  twitter: {
    card: "summary_large_image",
    title: "KnowledgeHub: AI Organizational Memory & Intelligence",
    description:
      "Centralize and understand organizational knowledge. Sync documents, insights, and decisions into one always-updated intelligence layer.",
  },
};
export default async function Home() {
  const { data, query, variables } = await (client as any).queries.knowledgehub(
    {
      relativePath: "index.json",
    }
  );
  return (
    <FeaturePageClient
      data={data}
      query={query}
      variables={variables}
      collectionKey="knowledgehub"
    />
  );
}
