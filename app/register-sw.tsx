
"use client";

import { useEffect } from "react";

export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => console.log("ROADLINK is ready"))
        .catch((error) =>
          console.error("ROADLINK registration failed:", error)
        );
    }
  }, []);

  return null;
}
