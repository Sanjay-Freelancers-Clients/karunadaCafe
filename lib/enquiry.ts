import { z } from "zod";

export const PLANS = ["Classic Plan (₹1.49 Lakh)", "Classic Plus Plan (₹3.6 Lakh)", "Platinum Plan (₹5.4 Lakh)", "Not sure yet"] as const;
export const BUDGETS = ["Under ₹2 Lakh", "₹2–4 Lakh", "₹4–6 Lakh", "₹6 Lakh+"] as const;
export const PROPERTY = ["Own property", "Rented / leased", "Still looking"] as const;
export const TIMELINE = ["Within 1 month", "1–3 months", "3–6 months", "Just exploring"] as const;

const pick = <T extends readonly [string, ...string[]]>(values: T, message: string) =>
  z.enum(values, { message });

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.email("Enter a valid email").max(120),
  city: z.string().trim().min(2, "Please enter your city").max(80),
  plan: pick(PLANS, "Please pick a plan"),
  budget: pick(BUDGETS, "Please pick a budget"),
  property: pick(PROPERTY, "Please pick one"),
  timeline: pick(TIMELINE, "Please pick a timeline"),
  message: z.string().trim().max(1000).optional(),
  // Lead source, filled in automatically by the form (never shown to the visitor)
  page: z.string().max(200).optional(),
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;

/** Field order + labels shared by the email and the Google Sheet row. */
export const ENQUIRY_FIELDS: [keyof Enquiry, string][] = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["city", "Preferred city / area"],
  ["plan", "Plan"],
  ["budget", "Budget"],
  ["property", "Property"],
  ["timeline", "Timeline"],
  ["message", "Message"],
  ["page", "Page"],
  ["utmSource", "Ad source"],
  ["utmMedium", "Ad medium"],
  ["utmCampaign", "Ad campaign"],
];
