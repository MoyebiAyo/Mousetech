"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initMotion } from "@/motion";

/** Starts the page's motion and cleans it up when the route changes. */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => initMotion(document.getElementById("main")!), [pathname]);

  return null;
}
