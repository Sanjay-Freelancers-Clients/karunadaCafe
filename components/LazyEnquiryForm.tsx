"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// react-hook-form + zod are the heaviest scripts on the page, so they load only when needed.
const EnquiryForm = dynamic(() => import("./EnquiryForm"), { ssr: false });

/** For forms below the first screen: loads the form when the visitor gets within about a screen of it.
 *  The wrapper keeps the form's height reserved, so nothing jumps. */
export default function LazyEnquiryForm({ defaultCity }: { defaultCity?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setNear(true);
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="min-h-[65.5rem] sm:min-h-[37.5rem]">
      {near && <EnquiryForm defaultCity={defaultCity} />}
    </div>
  );
}
