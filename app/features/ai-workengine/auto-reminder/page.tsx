import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Auto-Reminders: AI Nudges for Team Follow-Through",
  description:
    "Ensure follow-through with behavior-based nudges. Auto-Reminders detect stalled tasks and missing updates, alerting teams automatically.",
  openGraph: {
    title: "Auto-Reminders: AI Nudges for Team Follow-Through",
    description:
      "Ensure follow-through with behavior-based nudges. Auto-Reminders detect stalled tasks and missing updates, alerting teams automatically.",
    type: "website",
    url: "https://www.efforti.com/features/ai-workengine/auto-reminder",
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto-Reminders: AI Nudges for Team Follow-Through",
    description:
      "Ensure follow-through with behavior-based nudges. Auto-Reminders detect stalled tasks and missing updates, alerting teams automatically.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="aiWorkengineSubmodules" relativePath="auto-reminder.json" />
  );
}
