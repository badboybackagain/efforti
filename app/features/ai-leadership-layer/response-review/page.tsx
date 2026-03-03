import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Response Review AI: Ensure Complete Team Updates",
  description:
    "Eliminate vague updates. Response Review prompts teams for missing context, blockers, and details to ensure leadership-ready clarity.",
  openGraph: {
    title: "Response Review AI: Ensure Complete Team Updates",
    description:
      "Eliminate vague updates. Response Review prompts teams for missing context, blockers, and details to ensure leadership-ready clarity.",
    type: "website",
    url: "https://www.efforti.com/features/ai-leadership-layer/response-review",
  },
  twitter: {
    card: "summary_large_image",
    title: "Response Review AI: Ensure Complete Team Updates",
    description:
      "Eliminate vague updates. Response Review prompts teams for missing context, blockers, and details to ensure leadership-ready clarity.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiLeadershipLayerSubmodules" relativePath="response-review.json" />
  );
}
