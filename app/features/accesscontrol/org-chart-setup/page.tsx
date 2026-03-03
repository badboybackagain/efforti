import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Org Chart Setup: Define Roles & Accountability",
  description:
    "Map your organization for clarity. Define roles, reporting lines, and leadership pathways to power accurate visibility and ownership.",
  openGraph: {
    title: "Org Chart Setup: Define Roles & Accountability",
    description:
      "Map your organization for clarity. Define roles, reporting lines, and leadership pathways to power accurate visibility and ownership.",
    type: "website",
    url: "https://www.efforti.com/features/accesscontrol/org-chart-setup",
  },
  twitter: {
    card: "summary_large_image",
    title: "Org Chart Setup: Define Roles & Accountability",
    description:
      "Map your organization for clarity. Define roles, reporting lines, and leadership pathways to power accurate visibility and ownership.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="accessControlSubmodules" relativePath="org-chart-setup.json" howWorksFirst />
  );
}
