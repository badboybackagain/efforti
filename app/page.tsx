import type { Metadata } from "next";
import HomepageClient from "@/components/tina/HomepageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "Efforti: AI Leadership Assistant for Real-Time Clarity",
  description:
    "Efforti is the AI leadership assistant that turns hidden work into real-time clarity. Align teams, predict risks, and automate execution without micromanagement.",
  openGraph: {
    title: "Efforti: AI Leadership Assistant for Real-Time Clarity",
    description:
      "Efforti is the AI leadership assistant that turns hidden work into real-time clarity. Align teams, predict risks, and automate execution without micromanagement.",
    type: "website",
    url: "https://www.efforti.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Efforti: AI Leadership Assistant for Real-Time Clarity",
    description:
      "Efforti is the AI leadership assistant that turns hidden work into real-time clarity. Align teams, predict risks, and automate execution.",
  },
};

export default async function Home() {
  const { data, query, variables } = await (client as any).queries.homepage({
    relativePath: "index.json",
  });
  return <HomepageClient data={data} query={query} variables={variables} />;
}
