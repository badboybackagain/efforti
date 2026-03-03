import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Data Understanding: Turn Signals into Clarity | Efforti",
  description:
    "Interpret execution signals across tools. Efforti transforms scattered data into structured leadership insights without manual analysis.",
  openGraph: {
    title: "Data Understanding: Turn Signals into Clarity | Efforti",
    description:
      "Interpret execution signals across tools. Efforti transforms scattered data into structured leadership insights without manual analysis.",
    type: "website",
    url: "https://www.efforti.com/features/ai-workengine/data-understanding",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Understanding: Turn Signals into Clarity | Efforti",
    description:
      "Interpret execution signals across tools. Efforti transforms scattered data into structured leadership insights without manual analysis.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiWorkengineSubmodules" relativePath="data-understanding.json" />
  );
}
