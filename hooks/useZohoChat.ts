"use client";

import { useEffect } from "react";

export function useZohoChat() {
  useEffect(() => {
    // Prevent duplicate load
    if (document.getElementById("zsiqscript")) return;

    // Initialize Zoho safely
    window.$zoho = window.$zoho || {};
    window.$zoho.salesiq = window.$zoho.salesiq || {
      ready: function () {
        console.log("✅ Zoho SalesIQ is ready");
      },
    };

    // Create and inject the script
    const script = document.createElement("script");
    script.id = "zsiqscript";
    script.src =
      "https://salesiq.zohopublic.com/widget?wc=siq2ed38da6cba87fa1f69d23f70f2e94d4009a9655585699ab2374c94daa6cc362";
    script.defer = true;
    document.head.appendChild(script);

    // Cleanup on unmount
    return () => {
      const existing = document.getElementById("zsiqscript");
      if (existing) existing.remove();
    };
  }, []);
}
