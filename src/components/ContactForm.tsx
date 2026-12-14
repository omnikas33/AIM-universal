import { useEffect, useState } from "react"
import type { ChangeEvent, FormEvent, ReactNode } from "react"
import { products } from "../data/products"
import { PHONE_DISPLAY, whatsappLink } from "../data/site"

type Status = "idle" | "sending" | "sent" | "whatsapp" | "error"

type Fields = {
  name: string
  company: string
  email: string
  phone: string
  country: string
  product: string
  quantity: string
  message: string
  website: string
}

const empty: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  product: "",
  quantity: "",
  message: "",
  website: "",
}

function enquiryText(fields: Fields) {
  return [
    "Hello AIM Universal LLP, I would like to enquire about your agricultural products.",
    "",
    `Name: ${fields.name}`,
    `Company: ${fields.company || "—"}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Country: ${fields.country}`,
    `Product: ${fields.product || "—"}`,
    `Estimated quantity: ${fields.quantity || "—"}`,
    "",
    fields.message,
  ].join("\n")
}

export function ContactForm({ initialProduct = "" }: { initialProduct?: string }) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim()
  const [fields, setFields] = useState<Fields>({ ...empty, product: initialProduct })
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<Status>("idle")

  useEffect(() => {
    if (initialProduct) {
      setFields((current) => ({ ...current, product: initialProduct }))
    }
  }, [initialProduct])

  const set =
    (key: keyof Fields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((current) => ({ ...current, [key]: event.target.value }))
  }

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {}
    if (!fields.name.trim()) next.name = "Please enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = "Please enter a valid email address."
    if (!fields.phone.trim()) next.phone = "Please enter a phone number."
    if (!fields.country.trim()) next.country = "Please enter your country."
    if (!fields.message.trim()) next.message = "Please tell us what you are looking for."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (fields.website) return
    if (!validate()) return

    if (!endpoint) {
      window.open(whatsappLink(enquiryText(fields)), "_blank", "noopener,noreferrer")
      setStatus("whatsapp")
      return
    }

    setStatus("sending")
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name,
          company: fields.company,
          email: fields.email,
          phone: fields.phone,
          country: fields.country,
          product: fields.product,
          quantity: fields.quantity,
          message: fields.message,
        }),
      })
      if (!response.ok) throw new Error("Request failed")
      setStatus("sent")
      setFields({ ...empty, product: initialProduct })
    } catch {
      setStatus("error")
    }
  }

  return (
    <form id="quote" onSubmit={onSubmit} noValidate className="relative bg-white px-6 py-8 md:px-10 md:py-10">
      <span className="absolute inset-x-0 top-0 h-1 bg-gold" />
      <p className="eyebrow text-natural">Enquiry</p>
      <h2 className="display mt-3 text-4xl text-forest">Tell us what you need.</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {endpoint
          ? "This form is delivered to the address configured for the business."
          : `Until an email form is connected, sending opens WhatsApp (${PHONE_DISPLAY}) with your message ready to send.`}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input className="field-input" name="name" autoComplete="name" value={fields.name} onChange={set("name")} />
        </Field>
        <Field label="Company name" error={undefined}>
          <input className="field-input" name="company" autoComplete="organization" value={fields.company} onChange={set("company")} />
        </Field>
        <Field label="Email address" error={errors.email}>
          <input className="field-input" type="email" name="email" autoComplete="email" value={fields.email} onChange={set("email")} />
        </Field>
        <Field label="Phone number" error={errors.phone}>
          <input className="field-input" type="tel" name="phone" autoComplete="tel" value={fields.phone} onChange={set("phone")} />
        </Field>
        <Field label="Country" error={errors.country}>
          <input className="field-input" name="country" autoComplete="country-name" value={fields.country} onChange={set("country")} />
        </Field>
        <Field label="Product interested in">
          <select className="field-input" name="product" value={fields.product} onChange={set("product")}>
            <option value="">Select a product</option>
            {products.map((product) => (
              <option key={product.slug} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="Multiple products">Multiple products</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Estimated quantity">
          <input
            className="field-input"
            name="quantity"
            placeholder="Share a figure if you have one"
            value={fields.quantity}
            onChange={set("quantity")}
          />
        </Field>
      </div>
      <div className="mt-6">
        <Field label="Message" error={errors.message}>
          <textarea className="field-input min-h-32 resize-y" name="message" value={fields.message} onChange={set("message")} />
        </Field>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={fields.website} onChange={set("website")} />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex rounded-full bg-forest px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-cream transition hover:bg-gold hover:text-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : endpoint ? "Send enquiry" : "Continue on WhatsApp"}
      </button>

      {status === "sent" ? (
        <p className="mt-4 text-sm text-forest" role="status">
          Your enquiry was received. We will reply using the details you shared.
        </p>
      ) : null}
      {status === "whatsapp" ? (
        <p className="mt-4 text-sm text-forest" role="status">
          WhatsApp should now be open with your enquiry. Press send there to reach AIM Universal LLP. The form on this
          page has not submitted an email.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-4 text-sm text-[#8c3a2f]" role="alert">
          The form could not be delivered. Please call {PHONE_DISPLAY} or message us on WhatsApp.
        </p>
      ) : null}
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="eyebrow text-[0.65rem] text-natural">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-[#8c3a2f]">{error}</span> : null}
    </label>
  )
}
