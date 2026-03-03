"use client";

import { useCallback, useEffect, useState } from "react";

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

export function useRecaptcha() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!siteKey) {
      console.warn("Recaptcha site key is missing.");
      return;
    }

    // Check if script is already present
    // Check if script is already present
    const script = document.getElementById("recaptcha-v3-script") as HTMLScriptElement | null;
    
    if (script) {
      if (window.grecaptcha?.ready) {
        window.grecaptcha.ready(() => setIsReady(true));
      } else {
        // Script exists but grecaptcha not ready. Wait for it.
        const checkInterval = setInterval(() => {
          if (window.grecaptcha?.ready) {
            window.grecaptcha.ready(() => setIsReady(true));
            clearInterval(checkInterval);
          }
        }, 100);
        // Also attach load listener just in case
        script.addEventListener('load', () => {
             if (window.grecaptcha?.ready) {
                window.grecaptcha.ready(() => setIsReady(true));
             }
        });
        
        return () => clearInterval(checkInterval);
      }
      return;
    }

    const newScript = document.createElement("script");
    newScript.id = "recaptcha-v3-script";
    newScript.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    newScript.async = true;
    newScript.defer = true;
    newScript.onload = () => {
      window.grecaptcha?.ready(() => setIsReady(true));
    };
    document.body.appendChild(newScript);
  }, []);

  const execute = useCallback(
    async (action: string) => {
      if (!isReady || !siteKey || !window.grecaptcha) {
        console.warn("Recaptcha not ready or missing key.");
        return "";
      }
      return window.grecaptcha.execute(siteKey, { action });
    },
    [isReady]
  );

  return { execute, isReady };
}
