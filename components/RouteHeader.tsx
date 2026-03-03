"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import FunnelHeader from "./FunnelHeader";

export default function RouteHeader() {
  const pathname = usePathname() || "";

  if (
    pathname.startsWith("/team-efficiency-demo") ||
    pathname.startsWith("/curiosity-driven-demo")
  ) {
    return null;
  }
  if (pathname.startsWith("/team-efficiency")) {
    return <FunnelHeader />;
  }
  return <Header />;
}
