"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema, type Enquiry } from "@/lib/enquiry";

const plans = ["Karunaada Express", "Karunaada Cafe", "Karunaada Grand", "Not sure yet"] as const;

const inputCls =
  "w-full rounded-xl border-2 border-sand bg-cream px-4 py-3 text-ink placeholder:text-muted/70 focus:border-gold";

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema) });

  const onSubmit = async (data: Enquiry) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border-2 border-gold bg-cream p-8 text-center" role="status">
        <p className="font-display text-2xl font-extrabold text-red">ಧನ್ಯವಾದಗಳು! Thank you!</p>
        <p className="mt-2 text-ink-2">
          Your enquiry is in. Our franchise team will call you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="mb-1 block font-semibold text-ink">Name</label>
          <input id="enq-name" placeholder="Your full name" className={inputCls} {...register("name")} />
          {errors.name && <p className="mt-1 text-sm text-red" role="alert">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="enq-phone" className="mb-1 block font-semibold text-ink">Phone</label>
          <input id="enq-phone" type="tel" inputMode="numeric" placeholder="10-digit mobile" className={inputCls} {...register("phone")} />
          {errors.phone && <p className="mt-1 text-sm text-red" role="alert">{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="enq-city" className="mb-1 block font-semibold text-ink">City</label>
          <input id="enq-city" placeholder="Where do you want to open?" className={inputCls} {...register("city")} />
          {errors.city && <p className="mt-1 text-sm text-red" role="alert">{errors.city.message}</p>}
        </div>
        <div>
          <label htmlFor="enq-plan" className="mb-1 block font-semibold text-ink">Interested Plan</label>
          <select id="enq-plan" className={inputCls} defaultValue="" {...register("plan")}>
            <option value="" disabled>Select a plan</option>
            {plans.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.plan && <p className="mt-1 text-sm text-red" role="alert">{errors.plan.message}</p>}
        </div>
      </div>
      <button type="submit" disabled={status === "sending"} className="btn btn-red w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red" role="alert">
          Something went wrong — please try again or message us on WhatsApp.
        </p>
      )}
    </form>
  );
}
