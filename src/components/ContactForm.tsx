import { useEffect, useState } from "react"
import type { ChangeEvent, FormEvent, ReactNode } from "react"
import { products } from "../data/products"
import { EMAIL, PHONE_DISPLAY, whatsappLink } from "../data/site"
import { localizeProduct, useI18n } from "../i18n"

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
  const { copy } = useI18n()
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim()
  const catalogue = products.map((product) => localizeProduct(product, copy))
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
    if (!fields.name.trim()) next.name = copy.form.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = copy.form.errEmail
    if (!fields.phone.trim()) next.phone = copy.form.errPhone
    if (!fields.country.trim()) next.country = copy.form.errCountry
    if (!fields.message.trim()) next.message = copy.form.errMessage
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
      <p className="eyebrow text-natural">{copy.form.kicker}</p>
      <h2 className="display mt-3 text-4xl text-forest">{copy.form.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {endpoint ? copy.form.withEndpoint : `${copy.form.withoutEndpoint} (${PHONE_DISPLAY})`}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Field label={copy.form.name} error={errors.name}>
          <input className="field-input" name="name" autoComplete="name" value={fields.name} onChange={set("name")} />
        </Field>
        <Field label={copy.form.company} error={undefined}>
          <input className="field-input" name="company" autoComplete="organization" value={fields.company} onChange={set("company")} />
        </Field>
        <Field label={copy.form.email} error={errors.email}>
          <input className="field-input" type="email" name="email" autoComplete="email" value={fields.email} onChange={set("email")} />
        </Field>
        <Field label={copy.form.phone} error={errors.phone}>
          <input className="field-input" type="tel" name="phone" autoComplete="tel" value={fields.phone} onChange={set("phone")} />
        </Field>
        <Field label={copy.form.country} error={errors.country}>
          <input className="field-input" name="country" autoComplete="country-name" value={fields.country} onChange={set("country")} />
        </Field>
        <Field label={copy.form.product}>
          <select className="field-input" name="product" value={fields.product} onChange={set("product")}>
            <option value="">{copy.form.select}</option>
            {catalogue.map((product) => (
              <option key={product.slug} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value={copy.form.multiple}>{copy.form.multiple}</option>
            <option value={copy.form.unsure}>{copy.form.unsure}</option>
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label={copy.form.quantity}>
          <input
            className="field-input"
            name="quantity"
            placeholder={copy.form.quantityHint}
            value={fields.quantity}
            onChange={set("quantity")}
          />
        </Field>
      </div>
      <div className="mt-6">
        <Field label={copy.form.message} error={errors.message}>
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
        {status === "sending" ? copy.form.sending : endpoint ? copy.form.send : copy.form.whatsapp}
      </button>

      {status === "sent" ? (
        <p className="mt-4 text-sm text-forest" role="status">
          {copy.form.sent}
        </p>
      ) : null}
      {status === "whatsapp" ? (
        <p className="mt-4 text-sm text-forest" role="status">
          {copy.form.opened}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-4 text-sm text-[#8c3a2f]" role="alert">
          {copy.form.error} {PHONE_DISPLAY}. {EMAIL}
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
