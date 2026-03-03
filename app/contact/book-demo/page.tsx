import type { Metadata } from "next";
import BookDemoPageClient from "@/components/tina/BookDemoPageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "Book a Demo: See Efforti’s Execution Intelligence",
  description:
    "Schedule a personalized walkthrough. See how Efforti brings real-time visibility, alignment, and predictive insights to your team.",
  openGraph: {
    title: "Book a Demo: See Efforti’s Execution Intelligence",
    description:
      "Schedule a personalized walkthrough. See how Efforti brings real-time visibility, alignment, and predictive insights to your team.",
    type: "website",
    url: "https://www.efforti.com/book-demo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Demo: See Efforti’s Execution Intelligence",
    description:
      "Schedule a personalized walkthrough. See how Efforti brings real-time visibility, alignment, and predictive insights to your team.",
  },
};

export default async function ContactPage() {
  const { data, query, variables } = await (client as any).queries.bookDemo({
    relativePath: "index.json",
  });
  return <BookDemoPageClient data={data} query={query} variables={variables} />;
}
