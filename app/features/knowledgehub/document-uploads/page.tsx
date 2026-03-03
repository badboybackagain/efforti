import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Document Inventory: Live Organizational Knowledge Map",
  description:
    "A unified index of every document. Auto-scan and organize files across tools to create a single, searchable source of truth.",
  openGraph: {
    title: "Document Inventory: Live Organizational Knowledge Map",
    description:
      "A unified index of every document. Auto-scan and organize files across tools to create a single, searchable source of truth.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/document-inventory",
  },
  twitter: {
    card: "summary_large_image",
    title: "Document Inventory: Live Organizational Knowledge Map",
    description:
      "A unified index of every document. Auto-scan and organize files across tools to create a single, searchable source of truth.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="document-uploads.json" />
  );
}
