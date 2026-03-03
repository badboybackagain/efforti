import type { Metadata } from "next";
import ContactPageClient from "@/components/tina/ContactPageClient";
import { client } from "@/tina/__generated__/client";

export const metadata: Metadata = {
  title: "Contact Efforti: Sales, Support & Partnerships",
  description:
    "Ready to lead with clarity? Get in touch with our team for product walkthroughs, support, or partnership inquiries.",
  openGraph: {
    title: "Contact Efforti: Sales, Support & Partnerships",
    description:
      "Ready to lead with clarity? Get in touch with our team for product walkthroughs, support, or partnership inquiries.",
    type: "website",
    url: "https://www.efforti.com/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Efforti: Sales, Support & Partnerships",
    description:
      "Ready to lead with clarity? Get in touch with our team for product walkthroughs, support, or partnership inquiries.",
  },
};

export default async function ContactPage() {
  const { data, query, variables } = await (client as any).queries.contact({
    relativePath: "index.json",
  });
  return <ContactPageClient data={data} query={query} variables={variables} />;
}
