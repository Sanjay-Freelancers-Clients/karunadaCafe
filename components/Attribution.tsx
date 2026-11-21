"use client";

import { useEffect } from "react";

/** Remembers ad tracking tags (?utm_source=…) from the first page a visitor lands on,
 *  so the enquiry form can report which ad or campaign produced the lead. */
export default function Attribution() {
  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search);
      if (!q.has("utm_source") || sessionStorage.getItem("kc_utm")) return;
      const utm = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign"].map((k) => [k, q.get(k) ?? ""]));
      sessionStorage.setItem("kc_utm", JSON.stringify(utm));
    } catch {}
  }, []);
  return null;
}
