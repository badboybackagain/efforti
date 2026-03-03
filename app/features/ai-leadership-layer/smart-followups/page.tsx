import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Smart Follow-Ups: Automate Nudges & Reminders | Efforti",
  description:
    "Stop chasing updates. Efforti automatically tracks commitments, sends smart nudges, and closes execution loops to prevent drift.",
  openGraph: {
    title: "Smart Follow-Ups: Automate Nudges & Reminders | Efforti",
    description:
      "Stop chasing updates. Efforti automatically tracks commitments, sends smart nudges, and closes execution loops to prevent drift.",
    type: "website",
    url: "https://www.efforti.com/features/ai-leadership-layer/smart-followups",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Follow-Ups: Automate Nudges & Reminders | Efforti",
    description:
      "Stop chasing updates. Efforti automatically tracks commitments, sends smart nudges, and closes execution loops to prevent drift.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiLeadershipLayerSubmodules" relativePath="smart-followups.json" />
  );
}
