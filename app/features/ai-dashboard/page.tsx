import type { Metadata } from "next";
import FeaturePageClient from "@/components/tina/FeaturePageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "AI Leadership Dashboards for Real-Time Clarity | Efforti",
  description:
    "See execution truth instantly with Efforti's AI Dashboards. View workloads, blockers, alignment, and risks in real-time without chasing manual updates.",
  openGraph: {
    title: "AI Leadership Dashboards for Real-Time Clarity | Efforti",
    description:
      "See execution truth instantly with Efforti's AI Dashboards. View workloads, blockers, alignment, and risks in real-time without chasing manual updates.",
    type: "website",
    url: "https://www.efforti.com/features/ai-dashboards",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Leadership Dashboards for Real-Time Clarity | Efforti",
    description:
      "See execution truth instantly with Efforti's AI Dashboards. View workloads, blockers, alignment, and risks in real-time.",
  },
};

export default async function Home() {
  const { data, query, variables } = await (client as any).queries.aiDashboard({
    relativePath: "index.json",
  });
  return (
    <FeaturePageClient
      data={data}
      query={query}
      variables={variables}
      collectionKey="aiDashboard"
    />
  );
}
