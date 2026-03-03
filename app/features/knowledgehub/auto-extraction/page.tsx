import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Auto Extraction: Turn Docs into Execution Data",
  description:
    "Extract requirements, owners, and risks automatically. Turn static documents and chats into structured execution intelligence.",
  openGraph: {
    title: "Auto Extraction: Turn Docs into Execution Data",
    description:
      "Extract requirements, owners, and risks automatically. Turn static documents and chats into structured execution intelligence.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/auto-extraction",
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto Extraction: Turn Docs into Execution Data",
    description:
      "Extract requirements, owners, and risks automatically. Turn static documents and chats into structured execution intelligence.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="auto-extraction.json" />
  );
}
