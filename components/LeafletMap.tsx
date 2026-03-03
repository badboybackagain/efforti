"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type LeafletMapProps = {
  center?: [number, number];
  zoom?: number;
  className?: string;
};

declare global {
  interface Window {
    L?: any;
  }
}

const LeafletMap = ({
  center = [39.8283, -98.5795],
  zoom = 6,
  className,
}: LeafletMapProps) => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const [isScriptReady, setIsScriptReady] = useState(false);

  useEffect(() => {
    if (!isScriptReady) return;
    if (!mapRef.current || mapInstanceRef.current) return;
    if (!window.L) return;

    mapInstanceRef.current = window.L.map(mapRef.current).setView(
      center,
      zoom,
    );

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      minZoom: 3,
    }).addTo(mapInstanceRef.current);

    mapInstanceRef.current.zoomControl.setPosition("bottomright");

    const handleResize = () => {
      mapInstanceRef.current?.invalidateSize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
    };
  }, [center, zoom, isScriptReady]);

  return (
    <>
      <Script
        src="/vendor/leaflet.min.js"
        strategy="afterInteractive"
        onLoad={() => setIsScriptReady(true)}
      />
      <div ref={mapRef} className={className} />
    </>
  );
};

export default LeafletMap;
