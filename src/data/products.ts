export type SpecRow = {
  label: string
  value: string
}

export type Product = {
  slug: string
  name: string
  short: string
  overview: string
  points: string[]
  image: string
  alt: string
  secondaryImage?: string
  secondaryAlt?: string
  specs: SpecRow[]
  packaging: string
}

export const products: Product[] = [
  {
    slug: "turmeric-finger",
    name: "Turmeric Finger",
    short: "High curcumin content, vibrant natural colour and excellent quality.",
    overview:
      "Turmeric finger is the dried rhizome, offered whole for buyers who want the spice before it is milled. Colour and curcumin are real buying points for this crop. The percentage, moisture and grade for a lot are confirmed in writing with the enquiry — they are not published here yet.",
    points: [
      "Whole dried turmeric fingers",
      "Indian origin",
      "Vibrant natural colour, confirmed per lot",
      "Curcumin content stated with the lot specification",
    ],
    image: "/images/turmeric.webp",
    alt: "A large drying pile of yellow turmeric fingers",
    secondaryImage: "/images/turmeric-hand.webp",
    secondaryAlt: "A hand holding dried turmeric fingers above a drying yard",
    specs: [
      { label: "Product form", value: "Dried turmeric finger (whole rhizome)" },
      { label: "Origin", value: "India" },
      { label: "Curcumin", value: "To be confirmed" },
      { label: "Moisture", value: "To be confirmed" },
      { label: "Foreign matter", value: "To be confirmed" },
      { label: "Colour grade", value: "To be confirmed" },
      { label: "Shelf life", value: "To be confirmed" },
    ],
    packaging:
      "Bag type, weight and labelling are agreed for each order. A standard packing sheet will be added when the business supplies it.",
  },
  {
    slug: "groundnuts",
    name: "Groundnuts",
    short: "Bold, healthy and clean groundnuts sourced from India.",
    overview:
      "Groundnuts sourced in India for buyers who want a bold, clean lot. The photograph shows nuts in the shell. Whether an offer is in shell or as kernel, and the count or size, is confirmed with the enquiry.",
    points: [
      "Sourced from India",
      "Bold, clean groundnuts",
      "In-shell or kernel form confirmed per enquiry",
      "Grade details shared with the lot",
    ],
    image: "/images/groundnuts.webp",
    alt: "A pile of groundnuts in their shells",
    specs: [
      { label: "Product", value: "Groundnuts (peanuts)" },
      { label: "Origin", value: "India" },
      { label: "Form", value: "To be confirmed — in shell or kernel" },
      { label: "Count / size", value: "To be confirmed" },
      { label: "Moisture", value: "To be confirmed" },
      { label: "Foreign matter", value: "To be confirmed" },
      { label: "Shelf life", value: "To be confirmed" },
    ],
    packaging:
      "Packing format and weights are discussed per shipment. Nothing is listed here until a packing sheet is provided.",
  },
  {
    slug: "onion-powder",
    name: "Onion Powder",
    short: "Pure and natural onion powder for global culinary requirements.",
    overview:
      "Onion powder for culinary and food-industry use. The photograph shows the onion crop, not a milled sample. Mesh, colour and aroma are confirmed on the specification for each enquiry.",
    points: [
      "Milled onion, for culinary use",
      "Indian origin",
      "Suitable for buyers supplying food manufacture and trade",
      "Powder specification confirmed per lot",
    ],
    image: "/images/onion.webp",
    alt: "A close view of whole yellow onions, the crop behind onion powder",
    specs: [
      { label: "Product form", value: "Onion powder" },
      { label: "Origin", value: "India" },
      { label: "Mesh / particle size", value: "To be confirmed" },
      { label: "Moisture", value: "To be confirmed" },
      { label: "Colour", value: "To be confirmed" },
      { label: "Purity", value: "To be confirmed" },
      { label: "Shelf life", value: "To be confirmed" },
    ],
    packaging:
      "Liner, bag weight and labelling are agreed with the buyer. Standard weights are not published until they are supplied by the business.",
  },
  {
    slug: "sesame-seeds",
    name: "Sesame Seeds",
    short: "A nutrient-rich agricultural product, with quality-focused sourcing.",
    overview:
      "Sesame seeds for buyers who want a clean, consistent agricultural lot. Natural or hulled form, and the rest of the grade, are confirmed per enquiry rather than assumed from this page.",
    points: [
      "Sesame seeds of Indian origin",
      "Nutrient-rich agricultural crop",
      "Natural or hulled form confirmed per enquiry",
      "Cleanliness and grade agreed in the lot specification",
    ],
    image: "/images/sesame.webp",
    alt: "Pale sesame seeds filling a wooden spoon",
    specs: [
      { label: "Product", value: "Sesame seeds" },
      { label: "Origin", value: "India" },
      { label: "Form", value: "To be confirmed — natural or hulled" },
      { label: "Purity", value: "To be confirmed" },
      { label: "Moisture", value: "To be confirmed" },
      { label: "Admixture", value: "To be confirmed" },
      { label: "Shelf life", value: "To be confirmed" },
    ],
    packaging:
      "Packing is confirmed against each enquiry. Weights and bag types will be listed here once they are provided.",
  },
]

export function getProduct(slug: string | undefined) {
  return products.find((product) => product.slug === slug)
}

export function relatedProducts(slug: string) {
  return products.filter((product) => product.slug !== slug)
}
