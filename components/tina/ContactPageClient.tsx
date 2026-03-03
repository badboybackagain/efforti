"use client";

import { useTina } from "tinacms/dist/react";
import { ContactChannelsSection } from "@/sections/contact/ContactChannelsSection";
import { ContactFormSection } from "@/sections/contact/ContactFormSection";
import { ContactLocationSection } from "@/sections/contact/ContactLocationSection";

type ContactPageClientProps = {
  data: Record<string, any>;
  query: string;
  variables: Record<string, any>;
};

export default function ContactPageClient({
  data,
  query,
  variables,
}: ContactPageClientProps) {
  const tina = useTina({ data, query, variables });
  const contact = (tina.data as { contact: any }).contact;

  return (
    <>
      <ContactFormSection content={contact.form} />
      <ContactChannelsSection content={contact.channels} />
      <ContactLocationSection content={contact.location} />
    </>
  );
}
