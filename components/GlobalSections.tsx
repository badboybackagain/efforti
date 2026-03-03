"use client";

import { usePathname } from "next/navigation";
import TrustedSection from "@/components/TrustedSection";
import Testimonials from "@/components/Testimonials";

const HIDDEN_PREFIXES = [
  "/resources/blogs",
  "/resources/news-and-events",
  "/resources/whitepapers",
  "/team-efficiency-demo",
  "/curiosity-driven-demo",
];

export default function GlobalSections() {
  const pathname = usePathname();
  const shouldHide = HIDDEN_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (shouldHide) {
    return null;
  }

  return (
    <>
      <TrustedSection />
      <Testimonials />
    </>
  );
}
