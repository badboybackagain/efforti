"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const AnimationScripts = () => {
  const pathname = usePathname() ?? "/";

  // Key the script by pathname so it re-runs on each client route change, re-initializing animations.
  return (
    <>
      <Script
        key={`main-js-${pathname}`}
        src="/js/main.js"
        strategy="afterInteractive"
      />
      <RouteReinit pathname={pathname} />
    </>
  );
};

export default AnimationScripts;

const RouteReinit = ({ pathname }: { pathname: string }) => {
  useEffect(() => {
    // Trigger a custom event consumed by public/js/main.js to re-run animations after SPA navigations.
    window.dispatchEvent(new Event("reinit-animations"));
  }, [pathname]);

  return null;
};
