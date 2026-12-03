"use client";

import { useEffect } from "react";
import { initSite } from "@/lib/site";

// Starts the page's interactive features once the page is on screen.
export default function SiteBehaviour() {
  useEffect(() => {
    initSite();
  }, []);
  return null;
}
