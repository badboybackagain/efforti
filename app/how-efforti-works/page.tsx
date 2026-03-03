import type { Metadata } from "next";
import Benefitmatrix from "@/sections/how-efforti-works/Benefitmatrix";
import IntegrationSection from "@/sections/how-efforti-works/IntegrationSection";
import LeadershipSection from "@/sections/how-efforti-works/LeadershipSection";

export const metadata: Metadata = {
  title: "How Efforti Works: From Inputs to Execution Intelligence",
  description:
    "Understand the flow. See how Efforti captures signals, interprets meaning, and automates execution to drive predictable outcomes.",
  openGraph: {
    title: "How Efforti Works: From Inputs to Execution Intelligence",
    description:
      "Understand the flow. See how Efforti captures signals, interprets meaning, and automates execution to drive predictable outcomes.",
    type: "website",
    url: "https://www.efforti.com/how-it-works",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Efforti Works: From Inputs to Execution Intelligence",
    description:
      "Understand the flow. See how Efforti captures signals, interprets meaning, and automates execution to drive predictable outcomes.",
  },
};

export default function Home() {
  return (
    <>
      <Benefitmatrix />
      <LeadershipSection />
      <IntegrationSection />
    </>
  );
}
