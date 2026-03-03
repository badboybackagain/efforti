import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "AI Employee Assistant: Simplify Updates & Clarity",
  description:
    "Help employees focus on work. The AI Assistant guides updates, clarifies priorities, and surfaces blockers effortlessly.",
  openGraph: {
    title: "AI Employee Assistant: Simplify Updates & Clarity",
    description:
      "Help employees focus on work. The AI Assistant guides updates, clarifies priorities, and surfaces blockers effortlessly.",
    type: "website",
    url: "https://www.efforti.com/features/ai-conversationhub/employee-assistant",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Employee Assistant: Simplify Updates & Clarity",
    description:
      "Help employees focus on work. The AI Assistant guides updates, clarifies priorities, and surfaces blockers effortlessly.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiConversationHubSubmodules" relativePath="employee-assistant.json" />
  );
}
