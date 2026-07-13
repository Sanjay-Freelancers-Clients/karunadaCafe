import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().min(2, "Please enter your city"),
  plan: z.enum(["Karunaada Express", "Karunaada Cafe", "Karunaada Grand", "Not sure yet"], {
    message: "Please pick a plan",
  }),
});

export type Enquiry = z.infer<typeof enquirySchema>;
