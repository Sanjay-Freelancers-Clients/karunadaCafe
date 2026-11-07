import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHeader } from "@/components/Heading";
import { Instagram, Mail, MapPin, Phone } from "@/components/Icons";
import { site, telHref, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Karunaada Cafe for franchise enquiries, partnerships and support.",
};

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Phone", value: site.phone, href: telHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Corporate office", value: site.address },
    { icon: Instagram, label: "Instagram", value: site.instagramHandle, href: site.instagram },
  ];

  return (
    <>
      <PageHeader title="Let's talk" intro="Franchise enquiries, partnerships, or a question about your local outlet." />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div>
          <dl className="divide-y divide-line border-y border-line">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4 py-5">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <div className="min-w-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="break-words font-semibold text-ink hover:text-brand"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="font-semibold text-ink">{value}</span>
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 w-full sm:w-auto">
            Chat on WhatsApp
          </a>
          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <iframe
              title={`Map of ${site.name} corporate office`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>

        <div className="rounded-2xl bg-sand p-6 sm:p-8 lg:self-start">
          <h2 className="font-display text-2xl font-semibold text-ink">Franchise enquiry</h2>
          <p className="mt-2 text-ink-2">Share your details and our franchise team will call you back.</p>
          <div className="mt-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
