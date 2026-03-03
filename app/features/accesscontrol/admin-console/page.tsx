import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Admin Console: Centralized Governance & Security",
  description:
    "Manage governance at scale. A unified hub for org structure, permissions, and security settings for fast-moving organizations.",
  openGraph: {
    title: "Admin Console: Centralized Governance & Security",
    description:
      "Manage governance at scale. A unified hub for org structure, permissions, and security settings for fast-moving organizations.",
    type: "website",
    url: "https://www.efforti.com/features/accesscontrol/admin-console",
  },
  twitter: {
    card: "summary_large_image",
    title: "Admin Console: Centralized Governance & Security",
    description:
      "Manage governance at scale. A unified hub for org structure, permissions, and security settings for fast-moving organizations.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="accessControlSubmodules" relativePath="admin-console.json" howWorksFirst />
  );
}
