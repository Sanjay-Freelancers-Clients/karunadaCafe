import type { Metadata } from "next";
import { PageHeader } from "@/components/Heading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} uses the details you share in a franchise enquiry.`,
};

// TODO: have the client (or their lawyer) review this before launch, and add the effective date.
const sections: [string, string][] = [
  [
    "What we collect",
    "When you send a franchise enquiry we collect your name, mobile number, email, preferred city, the plan and budget you choose, your property status, your timeline and any message you write. We do not collect payment details on this website.",
  ],
  [
    "Why we collect it",
    "We use these details only to contact you about a Karunaada Cafe franchise: to call you back, share plan and territory details, and follow up on your enquiry.",
  ],
  [
    "Website analytics",
    "We use Google Tag Manager to count visits and see which pages and buttons are used, such as the enquiry form and WhatsApp chat. This uses cookies and does not include your name, phone number or email. You can block these cookies in your browser settings.",
  ],
  [
    "Where it is stored",
    "Enquiries are sent to our franchise team by email and recorded in a private spreadsheet that only our team can open. We do not sell or rent your details to anyone.",
  ],
  [
    "How long we keep it",
    "We keep enquiry details for as long as we are discussing a franchise with you, and delete them when you ask us to.",
  ],
  [
    "Your choices",
    `You can ask us to see, correct or delete your details at any time by writing to ${site.email} or calling ${site.phone}.`,
  ],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" intro="How we use the details you share in a franchise enquiry." />
      <section className="mx-auto max-w-3xl px-4 py-16 lg:py-20">
        <div className="space-y-10">
          {sections.map(([title, body]) => (
            <div key={title}>
              <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
              <p className="mt-3 text-ink-2">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
