import { homeFaqs } from "@/content/home-faqs";
import { outlets } from "@/content/outlets";
import { plans } from "@/content/plans";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** /llms.txt: a plain summary of the site for AI tools, built from the same data as the pages. */
export function GET() {
  const text = `# ${site.name}

> Tea and filter coffee cafe brand from Karnataka, India, offering franchises. ${site.tagline}.

## Pages
- [Franchise plans and FAQs](${site.url}/franchise)
- [Menu with prices](${site.url}/menu)
- [All outlets](${site.url}/outlets): ${outlets.length} listed, across Karnataka
- [Contact](${site.url}/contact)

## Franchise plans
${plans.map((p) => `- ${p.name}: ${p.priceFull} (${p.kind}).${p.note ? ` ${p.note}` : ""}`).join("\n")}

## Questions
${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Contact
- Phone and WhatsApp: ${site.phone}
- Email: ${site.email}
- Instagram: ${site.instagram}
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
