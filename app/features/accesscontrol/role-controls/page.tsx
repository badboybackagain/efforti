import type { Metadata } from "next";
import SubmodulePage from "@/components/tina/SubmodulePage";

export const metadata: Metadata = {
  title: "Role Controls: Intelligent Access & Permissions",
  description:
    "Manage visibility with precision. Define what leaders, managers, and contributors view and edit to ensure secure, focused execution.",
  openGraph: {
    title: "Role Controls: Intelligent Access & Permissions",
    description:
      "Manage visibility with precision. Define what leaders, managers, and contributors view and edit to ensure secure, focused execution.",
    type: "website",
    url: "https://www.efforti.com/features/accesscontrol/role-controls",
  },
  twitter: {
    card: "summary_large_image",
    title: "Role Controls: Intelligent Access & Permissions",
    description:
      "Manage visibility with precision. Define what leaders, managers, and contributors view and edit to ensure secure, focused execution.",
  },
};

export default function Home() {
  return (
    <SubmodulePage collection="accessControlSubmodules" relativePath="role-controls.json" howWorksFirst />
  );
}
