"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

import FunnelFooter from "@/components/FunnelFooter";

export default function RouteFooter() {
  const pathname = usePathname() || "";

  if (
    pathname.startsWith("/team-efficiency-demo") ||
    pathname.startsWith("/curiosity-driven-demo")
  ) {
    return null;
  }
  if (pathname.startsWith("/team-efficiency")) {
    return <FunnelFooter />;
  }
  return <Footer />;
}
