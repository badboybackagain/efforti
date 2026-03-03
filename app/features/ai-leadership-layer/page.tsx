import type { Metadata } from "next";
import FeaturePageClient from "@/components/tina/FeaturePageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "AI Leadership Layer: Automate Team Alignment & Follow-Ups",
  description:
    "Replace manual chasing with intelligent orchestration. Automate check-ins, follow-ups, and reporting with Efforti's AI Leadership Layer.",
  openGraph: {
    title: "AI Leadership Layer: Automate Team Alignment & Follow-Ups",
    description:
      "Replace manual chasing with intelligent orchestration. Automate check-ins, follow-ups, and reporting with Efforti's AI Leadership Layer.",
    type: "website",
    url: "https://www.efforti.com/features/ai-leadership-layer",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Leadership Layer: Automate Team Alignment & Follow-Ups",
    description:
      "Replace manual chasing with intelligent orchestration. Automate check-ins, follow-ups, and reporting with Efforti's AI Leadership Layer.",
  },
};
export default async function Home() {
  const { data, query, variables } = await (client as any).queries.aiLeadershipLayer(
    {
      relativePath: "index.json",
    }
  );
  return (
    <FeaturePageClient
      data={data}
      query={query}
      variables={variables}
      collectionKey="aiLeadershipLayer"
    />
  );
}
