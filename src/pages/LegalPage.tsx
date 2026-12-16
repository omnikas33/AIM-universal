import { Seo } from "../components/Seo"
import { PHONE_DISPLAY, PHONE_TEL, SITE_NAME } from "../data/site"
import { useI18n } from "../i18n"

type Kind = "privacy" | "terms"

const copy: Record<Kind, { title: string; description: string; path: string; sections: Array<{ heading: string; body: string[] }> }> = {
  privacy: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: "How AIM Universal LLP handles enquiries sent through this website.",
    path: "/privacy",
    sections: [
      {
        heading: "What this page covers",
        body: [
          "This website is a static brochure. It does not run user accounts, a checkout, or a database of its own.",
          "If you call or message us, we receive whatever you choose to send: your name, company, contact details, and the content of the enquiry.",
        ],
      },
      {
        heading: "The enquiry form",
        body: [
          "Until an email service is connected, the form opens WhatsApp with your message so you can send it yourself. In that case the website does not store the form.",
          "If a form endpoint is later configured, the details you submit are sent to that service so the business can reply. Do not include information you are not willing to share with a supplier.",
        ],
      },
      {
        heading: "What we do not do",
        body: [
          "We do not sell enquiry details. We do not use them for unrelated marketing lists.",
          "This site does not ask for payment card numbers.",
        ],
      },
      {
        heading: "Asking us to delete an enquiry",
        body: [
          `To ask about an enquiry you have already sent, call ${PHONE_DISPLAY}. A registered email address will be added here when the business provides one.`,
        ],
      },
    ],
  },
  terms: {
    title: `Terms & Conditions | ${SITE_NAME}`,
    description: "Terms for using the AIM Universal LLP website. Trade contracts are agreed separately.",
    path: "/terms",
    sections: [
      {
        heading: "This website",
        body: [
          `${SITE_NAME} publishes this site to introduce its agricultural products and to receive business enquiries.`,
          "Trade is not completed on the website. Quantity, price, specification, packing and shipment are agreed separately.",
        ],
      },
      {
        heading: "Product information",
        body: [
          "Descriptions introduce the crops. Where a product sheet has been supplied, its figures are published on that product page. Turmeric numbers are still open. A shipment is governed by the specification agreed in writing, not by this website alone.",
          "Photographs illustrate the commodities and agricultural landscapes. They are not a record of a particular lot.",
          "Phrases such as 100% Natural, Superior Quality and Global Standards describe brand values. They are not third-party certifications.",
        ],
      },
      {
        heading: "Enquiries",
        body: [
          "Sending an enquiry, by form, phone or WhatsApp, is not an order and not an acceptance of an offer.",
          `The published phone number is ${PHONE_DISPLAY}.`,
        ],
      },
      {
        heading: "Liability",
        body: [
          "Information on this site is provided in good faith for general introduction. A buyer should rely on the specification and contract agreed for a shipment, not on this website alone.",
          "These terms should be read by the business with its own counsel before they are treated as final legal text.",
        ],
      },
    ],
  },
}

export default function LegalPage({ kind }: { kind: Kind }) {
  const { copy: ui } = useI18n()
  const page = copy[kind]
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <article className="bg-cream">
        <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
          <p className="eyebrow text-natural">{SITE_NAME}</p>
          <h1 className="display mt-4 text-5xl md:text-6xl">{kind === "privacy" ? "Privacy Policy" : "Terms & Conditions"}</h1>
          <p className="mt-6 text-sm text-muted">{ui.legal.notice}</p>
          <div className="mt-12 space-y-10">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <p className="mt-12 text-sm text-muted">
            Telephone: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </article>
    </>
  )
}
