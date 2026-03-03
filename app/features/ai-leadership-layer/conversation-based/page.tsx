import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Conversation-Based Check-Ins: Natural Team Updates",
  description:
    "Let teams update naturally. Efforti turns conversational messages into structured progress, blocker, and alignment insights automatically.",
  openGraph: {
    title: "Conversation-Based Check-Ins: Natural Team Updates",
    description:
      "Let teams update naturally. Efforti turns conversational messages into structured progress, blocker, and alignment insights automatically.",
    type: "website",
    url: "https://www.efforti.com/features/ai-leadership-layer/conversation-based",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversation-Based Check-Ins: Natural Team Updates",
    description:
      "Let teams update naturally. Efforti turns conversational messages into structured progress, blocker, and alignment insights automatically.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiLeadershipLayerSubmodules" relativePath="conversation-based.json" />
  );
}
