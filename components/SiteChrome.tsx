"use client";

import { usePathname } from "next/navigation";

/** Hides site chrome (nav, footer, intro…) on the access gate. Client-side so it
 *  updates on the SPA hop from /access → / (the root layout doesn't re-render). */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/access" ? null : <>{children}</>;
}
