import type { Metadata } from "next";
import FeaturePageClient from "@/components/tina/FeaturePageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "AccessControl: Secure Role-Based Visibility | Efforti",
  description:
    "Ensure the right people see the right work. Leadership-grade role-based access control for secure, structured organizational visibility.",
  openGraph: {
    title: "AccessControl: Secure Role-Based Visibility | Efforti",
    description:
      "Ensure the right people see the right work. Leadership-grade role-based access control for secure, structured organizational visibility.",
    type: "website",
    url: "https://www.efforti.com/features/accesscontrol",
  },
  twitter: {
    card: "summary_large_image",
    title: "AccessControl: Secure Role-Based Visibility | Efforti",
    description:
      "Ensure the right people see the right work. Leadership-grade role-based access control for secure, structured organizational visibility.",
  },
};
export default async function Home() {
  const { data, query, variables } = await (client as any).queries.accessControl({
    relativePath: "index.json",
  });
  return (
    <FeaturePageClient
      data={data}
      query={query}
      variables={variables}
      collectionKey="accessControl"
    />
  );
}
