export const SITE_URL = "https://theaimuniversal.com"
export const PHONE_DISPLAY = "+91 9146932999"
export const PHONE_TEL = "+919146932999"
export const WHATSAPP_NUMBER = "919146932999"
export const EMAIL = "Aimuniversal.exports@gmail.com"
export const EMAIL_HREF = `mailto:${EMAIL}`
export const WEB_DEV_PHONE = "7447744333"
export const WEB_DEV_TEL = "+917447744333"
export const SITE_NAME = "AIM Universal LLP"

export const DEFAULT_ENQUIRY =
  "Hello AIM Universal LLP, I would like to enquire about your agricultural products."

export function pageUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

export function whatsappLink(message = DEFAULT_ENQUIRY) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "products", label: "Our Products", href: "/#products" },
  { id: "vision", label: "Our Vision & Mission", href: "/#vision" },
  { id: "why-us", label: "Why Choose Us", href: "/#why-us" },
  { id: "global", label: "Global Presence", href: "/#global" },
  { id: "contact", label: "Contact Us", href: "/contact" },
] as const

export const sectionDots = [
  { id: "home", label: "Home" },
  { id: "about", label: "Introduction" },
  { id: "products", label: "Products" },
  { id: "vision", label: "Vision and mission" },
  { id: "why-us", label: "Why choose us" },
  { id: "global", label: "Global presence" },
] as const

export const whyItems = [
  {
    title: "Quality-Focused Sourcing",
    copy: "We look for produce with the colour, cleanliness and uniformity a buyer can plan around. The standard for each lot is agreed before it moves.",
  },
  {
    title: "Premium Indian Agricultural Products",
    copy: "Turmeric fingers, groundnuts, onion powder and sesame seeds — Indian crops prepared for international trade.",
  },
  {
    title: "Consistent Product Standards",
    copy: "Specifications are written down with the enquiry, so quality is a shared reference rather than a vague promise.",
  },
  {
    title: "Reliable Business Partnerships",
    copy: "Clear replies and follow-through, from the first conversation through to the planning of a shipment.",
  },
  {
    title: "Customer-Centric Approach",
    copy: "Form, packing and documents are discussed around the buyer’s requirement, not forced into a single offer.",
  },
  {
    title: "Commitment to Sustainability",
    copy: "We prefer sourcing relationships that respect farming communities and the land the crop comes from.",
  },
] as const

export const values = [
  {
    title: "100% Natural",
    copy: "We work with agricultural crops in their natural form. This is a guiding value, not a third-party certification.",
  },
  {
    title: "Superior Quality",
    copy: "Colour, cleanliness and consistency are the qualities we ask of every lot we discuss with a buyer.",
  },
  {
    title: "Global Standards",
    copy: "Packing and documents are aligned with what each buyer’s market requires. This is not a claim of a named accreditation.",
  },
] as const
