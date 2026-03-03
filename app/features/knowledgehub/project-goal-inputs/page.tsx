import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Project & Goal Inputs: Structure Strategy for Execution",
  description:
    "Operationalize your goals. Translate strategies and project definitions into structured intelligence for alignment and tracking.",
  openGraph: {
    title: "Project & Goal Inputs: Structure Strategy for Execution",
    description:
      "Operationalize your goals. Translate strategies and project definitions into structured intelligence for alignment and tracking.",
    type: "website",
    url: "https://www.efforti.com/features/knowledgehub/project-goal-inputs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Project & Goal Inputs: Structure Strategy for Execution",
    description:
      "Operationalize your goals. Translate strategies and project definitions into structured intelligence for alignment and tracking.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="knowledgehubSubmodules" relativePath="project-goal-inputs.json" />
  );
}
