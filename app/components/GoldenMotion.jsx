"use client";

import { useEffect, useRef } from "react";

/**
 * The existing WebGL and Canvas renderers run only in the browser, after React
 * hydrates the route. Site navigation intentionally uses document links so that
 * each page owns a single render loop and restores its scroll position natively.
 */
export default function GoldenMotion({ home = false }) {
  const initialized = useRef(false);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    async function start() {
      await import("../golden/energy-engine");
      if (home) {
        await import("../golden/fibres");
        await import("../golden/shared");
        await import("../golden/content-fibres");
      } else {
        await import("../golden/pages");
        await import("../golden/shared");
        await import("../golden/content-fibres");
        await import("../golden/fibres");
      }
    }
    start().catch(error => console.error("Metrova motion initialization failed", error));
  }, [home]);
  return null;
}
