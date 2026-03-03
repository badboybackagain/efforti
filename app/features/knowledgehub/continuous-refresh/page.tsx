import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Continuous Refresh: Always-Updated Knowledge Sync",
  description:
    "Eliminate outdated info. Continuous Refresh monitors docs and conversations to keep your KnowledgeHub synced and accurate in real time.",
  openGraph: {
    title: "Continuous Refresh: Always-Updated Knowledge Sync",
    description:
      "Eliminate outdated info. Continuous Refresh monitors docs and conversations to keep your KnowledgeHub synced and accurate in real time.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/continuous-refresh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Continuous Refresh: Always-Updated Knowledge Sync",
    description:
      "Eliminate outdated info. Continuous Refresh monitors docs and conversations to keep your KnowledgeHub synced and accurate in real time.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="continuous-refresh.json" />
  );
}
