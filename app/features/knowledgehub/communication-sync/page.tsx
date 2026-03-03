import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Communication Sync: Turn Chat into Intelligence",
  description:
    "Extract value from Slack and Teams. Capture decisions, blockers, and updates from conversations and map them to execution workflows.",
  openGraph: {
    title: "Communication Sync: Turn Chat into Intelligence",
    description:
      "Extract value from Slack and Teams. Capture decisions, blockers, and updates from conversations and map them to execution workflows.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/communication-sync",
  },
  twitter: {
    card: "summary_large_image",
    title: "Communication Sync: Turn Chat into Intelligence",
    description:
      "Extract value from Slack and Teams. Capture decisions, blockers, and updates from conversations and map them to execution workflows.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="communication-sync.json" />
  );
}
