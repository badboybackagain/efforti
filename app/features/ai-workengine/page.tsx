import type { Metadata } from "next";
import FeaturePageClient from "@/components/tina/FeaturePageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "AI WorkEngine: Automate Workflows & Execution | Efforti",
  description:
    "Remove operational drag. The AI WorkEngine analyzes signals, detects gaps, and automates reminders to keep high-velocity teams moving.",
  openGraph: {
    title: "AI WorkEngine: Automate Workflows & Execution | Efforti",
    description:
      "Remove operational drag. The AI WorkEngine analyzes signals, detects gaps, and automates reminders to keep high-velocity teams moving.",
    type: "website",
    url: "https://www.efforti.com/features/ai-workengine",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI WorkEngine: Automate Workflows & Execution | Efforti",
    description:
      "Remove operational drag. The AI WorkEngine analyzes signals, detects gaps, and automates reminders to keep high-velocity teams moving.",
  },
};
export default async function Home() {
  const { data, query, variables } = await (client as any).queries.aiWorkengine(
    {
      relativePath: "index.json",
    }
  );
  return (
    <FeaturePageClient
      data={data}
      query={query}
      variables={variables}
      collectionKey="aiWorkengine"
    />
  );
}
