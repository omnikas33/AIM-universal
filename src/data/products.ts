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
  confirmed: boolean
}

export const products: Product[] = [
  {
    slug: "turmeric-finger",
    name: "Turmeric Finger",
    short: "Whole dried fingers from India, chosen for colour. Curcumin is stated with the lot.",
    overview:
      "Turmeric finger is the dried rhizome, supplied whole, before it is milled. The buying points are the finger form and the colour: deep golden yellow to orange once the skin is broken. Curcumin, moisture and foreign matter are real specifications, and they move with the season, so they are stated with the lot rather than printed here as one number for every shipment. Origin is India. Bag type, weight and labelling are agreed on the order.",
    points: [
      "Whole dried rhizome, not a powder",
      "Deep golden yellow to orange",
      "Indian origin",
      "Curcumin, moisture and foreign matter stated with the lot",
    ],
    image: "/images/turmeric.webp",
    alt: "A close pile of dried turmeric fingers",
    secondaryImage: "/images/turmeric-colour.webp",
    secondaryAlt: "Broken turmeric fingers showing a deep golden interior",
    specs: [
      { label: "Product form", value: "Dried turmeric finger (whole rhizome)" },
      { label: "Origin", value: "India" },
      { label: "Appearance", value: "Finger-shaped dried rhizomes" },
      { label: "Colour", value: "Deep golden yellow to orange" },
      { label: "Supply", value: "Whole finger, before milling" },
      { label: "Use", value: "Spice, colour and milling" },
      { label: "Curcumin", value: "Stated with the lot" },
      { label: "Moisture", value: "Stated with the lot" },
      { label: "Foreign matter", value: "Stated with the lot" },
      { label: "Packing", value: "Agreed for each order" },
    ],
    packaging:
      "Bag type, weight and labelling are agreed for each order. A standard packing sheet has not been issued for turmeric yet.",
    confirmed: false,
  },
  {
    slug: "groundnuts",
    name: "Raw Peanuts",
    short: "Premium quality Indian peanuts, without shell, for global markets.",
    overview:
      "Bold runner peanuts, supplied without the shell. The sheet lists counts of 40/50 and 60/70 per ounce, moisture of 5% maximum, aflatoxin below 10 PPB, and a 9 month shelf life. Packing on the sheet is a 50 kg jute bag. FSSAI is the certification named on that sheet.",
    points: [
      "Bold runner variety",
      "Without shell",
      "Counts 40/50 and 60/70",
      "Aflatoxin below 10 PPB",
      "FSSAI listed on the product sheet",
    ],
    image: "/images/groundnuts.webp",
    alt: "Raw peanut kernels without shells on a dark surface",
    specs: [
      { label: "Variety", value: "Bold (Runner)" },
      { label: "Product", value: "Raw peanut" },
      { label: "Count per ounce", value: "40/50, 60/70" },
      { label: "Form", value: "Without shell" },
      { label: "Moisture", value: "≤ 5% max." },
      { label: "Packaging", value: "Jute bag, 50 kg" },
      { label: "Aflatoxin", value: "Below 10 PPB" },
      { label: "Shelf life", value: "9 months" },
      { label: "Certification", value: "FSSAI" },
      { label: "Origin", value: "India" },
    ],
    packaging: "Jute bag, 50 kg, as listed on the product sheet.",
    confirmed: true,
  },
  {
    slug: "onion-powder",
    name: "White Onion Powder",
    short: "Dehydrated white onion powder for global culinary use.",
    overview:
      "White onion powder from dehydrated onion. The product sheet lists a white colour, mesh from 40 to 80, moisture of 5% maximum, and A grade. Ingredients are given as 100% onion. The standard pack on the sheet is a 25 kg PP bag.",
    points: ["100% onion", "White colour", "Mesh 40–80 available", "Dehydrated powder", "A grade on the product sheet"],
    image: "/images/onion.webp",
    alt: "A mound of pale white onion powder",
    specs: [
      { label: "Product", value: "100% pure onion powder" },
      { label: "Colour", value: "White" },
      { label: "Mesh size", value: "40–80 available" },
      { label: "Processing", value: "Dehydrated" },
      { label: "Packaging", value: "25 kg PP bag" },
      { label: "Form", value: "Powder" },
      { label: "Moisture", value: "5% max." },
      { label: "Ingredients", value: "100% onion" },
      { label: "Quality grade", value: "A grade" },
    ],
    packaging: "25 kg PP bag, as listed on the product sheet.",
    confirmed: true,
  },
  {
    slug: "sesame-hulled",
    name: "Hulled White Sesame",
    short: "Bright white seed with the husk removed, for tahini, bakery and confectionery.",
    overview:
      "Mechanically hulled white sesame. The outer husk is removed, which gives a bright white colour, a smooth texture and a mild nutty taste. The product sheet lists purity of at least 99.95%, moisture of 5.0% or below, foreign matter of 0.05% or below, broken seeds of 1.0% or below, and oil content of 48–52%. Seed size is about 2–3 mm. Shelf life is 12 months from packing. Natural white sesame, with the husk kept, is a separate grade.",
    points: [
      "Mechanically hulled",
      "Bright white",
      "Purity ≥ 99.95%",
      "Oil content 48–52%",
      "For tahini, bakery and confectionery",
    ],
    image: "/images/sesame-hulled.webp",
    alt: "A close view of bright white sesame seeds",
    specs: [
      { label: "Colour", value: "Bright white" },
      { label: "Type", value: "Mechanically hulled" },
      { label: "Purity", value: "≥ 99.95%" },
      { label: "Moisture", value: "≤ 5.0%" },
      { label: "Foreign matter", value: "≤ 0.05%" },
      { label: "Broken seeds", value: "≤ 1.0%" },
      { label: "Oil content", value: "48–52%" },
      { label: "Taste", value: "Mild, delicate nutty aroma" },
      { label: "Seed size", value: "Approx. 2–3 mm" },
      { label: "Ideal for", value: "Tahini, bakery, confectionery" },
      { label: "Shelf life", value: "12 months from packing" },
      { label: "Packing", value: "25 kg / 50 kg PP bags, or as required" },
    ],
    packaging: "25 kg or 50 kg PP bags, or as required.",
    confirmed: true,
  },
  {
    slug: "sesame-natural",
    name: "Natural White Sesame",
    short: "Creamy white seed with the husk kept, for oil, bakery and food processing.",
    overview:
      "Unhulled natural white sesame. The husk stays on, so the seed is creamy white, crunchier, and stronger in aroma than the hulled grade. The product sheet lists purity of at least 99.5%, moisture of 6.0% or below, foreign matter of 0.05% or below, broken seeds of 1.0% or below, and oil content of 48–50%. Seed size is about 2–3 mm. Shelf life is 12 months from packing. Hulled white sesame, with the husk removed, is a separate grade.",
    points: [
      "Unhulled, husk retained",
      "Creamy white",
      "Purity ≥ 99.5%",
      "Oil content 48–50%",
      "For oil extraction, bakery and food processing",
    ],
    image: "/images/sesame-natural.webp",
    alt: "A sack filled with creamy white sesame seeds",
    specs: [
      { label: "Colour", value: "Creamy white" },
      { label: "Type", value: "Unhulled / natural" },
      { label: "Purity", value: "≥ 99.5%" },
      { label: "Moisture", value: "≤ 6.0%" },
      { label: "Foreign matter", value: "≤ 0.05%" },
      { label: "Broken seeds", value: "≤ 1.0%" },
      { label: "Oil content", value: "48–50%" },
      { label: "Taste", value: "Rich, stronger nutty aroma" },
      { label: "Seed size", value: "Approx. 2–3 mm" },
      { label: "Ideal for", value: "Oil extraction, bakery, food processing" },
      { label: "Shelf life", value: "12 months from packing" },
      { label: "Packing", value: "25 kg / 50 kg PP bags, or as required" },
    ],
    packaging: "25 kg or 50 kg PP bags, or as required.",
    confirmed: true,
  },
]

export function getProduct(slug: string | undefined) {
  return products.find((product) => product.slug === slug)
}

export function relatedProducts(slug: string) {
  return products.filter((product) => product.slug !== slug)
}
