import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Docs Sync: Real-Time Multi-Platform Document Sync",
  description:
    "Connect your drives and tools. Docs Sync ensures KnowledgeHub reflects the latest file versions across Google, Microsoft, and Notion.",
  openGraph: {
    title: "Docs Sync: Real-Time Multi-Platform Document Sync",
    description:
      "Connect your drives and tools. Docs Sync ensures KnowledgeHub reflects the latest file versions across Google, Microsoft, and Notion.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/docs-sync",
  },
  twitter: {
    card: "summary_large_image",
    title: "Docs Sync: Real-Time Multi-Platform Document Sync",
    description:
      "Connect your drives and tools. Docs Sync ensures KnowledgeHub reflects the latest file versions across Google, Microsoft, and Notion.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="work-docs-sync.json" />
  );
}
