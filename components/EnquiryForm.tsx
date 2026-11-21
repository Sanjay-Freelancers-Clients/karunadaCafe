"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BUDGETS, PLANS, PROPERTY, TIMELINE, enquirySchema, type Enquiry } from "@/lib/enquiry";
import { whatsappLink } from "@/content/site";
import { track } from "@/lib/track";
import { ArrowRight, Check } from "./Icons";

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-gold/25 aria-[invalid=true]:border-danger";

export default function EnquiryForm({ defaultCity }: { defaultCity?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema), defaultValues: { city: defaultCity } });

  const onSubmit = async (data: Enquiry) => {
    setStatus("sending");
    let utm: Record<string, string> = {};
    try {
      utm = JSON.parse(sessionStorage.getItem("kc_utm") ?? "{}");
    } catch {}
    const payload = { ...data, page: location.pathname, utmSource: utm.utm_source, utmMedium: utm.utm_medium, utmCampaign: utm.utm_campaign };
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) track("generate_lead", { plan: data.plan }); // no personal details are sent to analytics
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-6 text-center" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft text-brand">
          <Check className="h-7 w-7" />
        </span>
        <p className="mt-4 font-display text-2xl font-semibold text-ink">Enquiry received</p>
        <p className="mt-2 text-ink-2">Our franchise team will call you on the number you shared.</p>
      </div>
    );
  }

  const field = (id: keyof Enquiry, label: string, input: React.ReactNode, hint?: string) => (
    <div>
      <label htmlFor={`enq-${id}`} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {hint && <span className="ml-1 font-normal text-muted">{hint}</span>}
      </label>
      {input}
      {errors[id] && (
        <p id={`enq-${id}-err`} className="mt-1.5 text-sm text-danger" role="alert">
          {errors[id]?.message}
        </p>
      )}
    </div>
  );

  const a11y = (id: keyof Enquiry) => ({
    id: `enq-${id}`,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `enq-${id}-err` : undefined,
  });

  const select = (id: keyof Enquiry, options: readonly string[], placeholder: string) => (
    <select {...a11y(id)} className={inputCls} defaultValue="" {...register(id)}>
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Full name", <input {...a11y("name")} autoComplete="name" placeholder="Your name" className={inputCls} {...register("name")} />)}
        {field(
          "phone",
          "Mobile number",
          <input {...a11y("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} placeholder="10-digit mobile" className={inputCls} {...register("phone")} />,
        )}
        {field("email", "Email", <input {...a11y("email")} type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} {...register("email")} />)}
        {field("city", "Preferred city / area", <input {...a11y("city")} autoComplete="address-level2" placeholder="Where do you want to open?" className={inputCls} {...register("city")} />)}
        {field("plan", "Franchise plan", select("plan", PLANS, "Select a plan"))}
        {field("budget", "Investment budget", select("budget", BUDGETS, "Select a range"))}
        {field("property", "Do you have a property?", select("property", PROPERTY, "Select one"))}
        {field("timeline", "When do you plan to start?", select("timeline", TIMELINE, "Select a timeline"))}
      </div>
      {field(
        "message",
        "Anything else?",
        <textarea {...a11y("message")} rows={3} placeholder="Location details, questions, experience…" className={inputCls} {...register("message")} />,
        "(optional)",
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          Your details stay with our franchise team.{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
            Privacy policy
          </Link>
        </p>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary shrink-0">
          {status === "sending" ? "Sending…" : "Send enquiry"}
          {status !== "sending" && <ArrowRight />}
        </button>
      </div>
      {status === "error" && (
        <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          Something went wrong. Please try again, or{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            message us on WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
