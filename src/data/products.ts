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
    short: "Salem dried turmeric fingers. Curcumin 3–4%, A grade, double polish.",
    overview:
      "Dried turmeric fingers, Salem variety. The product sheet lists curcumin at 3–4%, finger form, moisture of 10% maximum, A grade, double polish, and a dried processing state. Packing is a 50 kg jute bag.",
    points: ["Salem variety", "Curcumin 3–4%", "A grade, double polish", "50 kg jute bag"],
    image: "/images/turmeric.webp",
    alt: "A large drying pile of yellow turmeric fingers",
    secondaryImage: "/images/turmeric-hand.webp",
    secondaryAlt: "A hand holding dried turmeric fingers above a drying yard",
    specs: [
      { label: "Variety", value: "Salem" },
      { label: "Curcumin Content", value: "3–4%" },
      { label: "Form", value: "Finger" },
      { label: "Moisture", value: "10% Max." },
      { label: "Grade", value: "A Grade" },
      { label: "Polish", value: "Double Polish" },
      { label: "Processing State", value: "Dried" },
      { label: "Packaging", value: "50 kg Jute Bag" },
    ],
    packaging: "50 kg jute bag.",
    confirmed: true,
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
    alt: "A pile of raw peanut kernels without shells",
    specs: [
      { label: "Variety", value: "Bold (Runner)" },
      { label: "Product", value: "Raw Peanut" },
      { label: "Count per Ounce", value: "40/50, 60/70" },
      { label: "Form", value: "Without Shell" },
      { label: "Moisture Content", value: "≤ 5% Max." },
      { label: "Packaging", value: "Jute Bag (50 kg)" },
      { label: "Aflatoxins Level", value: "Below 10 PPB" },
      { label: "Shelf Life", value: "9 Months" },
      { label: "Certification", value: "FSSAI" },
      { label: "Origin", value: "India" },
    ],
    packaging: "Jute bag, 50 kg.",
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
    alt: "A wooden bowl of white onion powder with white onions beside it",
    specs: [
      { label: "Product", value: "100% Pure Onion Powder" },
      { label: "Colour", value: "White" },
      { label: "Mesh Size", value: "40–80 available" },
      { label: "Processing Method", value: "Dehydrated" },
      { label: "Packaging Size", value: "25 kg. PP Bag" },
      { label: "Form", value: "Powder" },
      { label: "Moisture", value: "5% Max." },
      { label: "Ingredients", value: "100% Onion" },
      { label: "Quality Grade", value: "A Grade" },
    ],
    packaging: "25 kg PP bag.",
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
      { label: "Colour", value: "Bright White" },
      { label: "Type", value: "Mechanically Hulled" },
      { label: "Purity", value: "≥ 99.95%" },
      { label: "Moisture", value: "≤ 5.0%" },
      { label: "Foreign Matter", value: "≤ 0.05%" },
      { label: "Broken Seeds", value: "≤ 1.0%" },
      { label: "Oil Content", value: "48–52%" },
      { label: "Taste & Aroma", value: "Mild, delicate nutty aroma" },
      { label: "Seed Size", value: "Approx. 2–3 mm" },
      { label: "Ideal For", value: "Tahini, bakery, confectionery" },
      { label: "Shelf Life", value: "12 Months from Packing" },
      { label: "Packing", value: "25 kg / 50 kg PP Bags or as per requirement" },
    ],
    packaging: "25 kg / 50 kg PP bags, or as required.",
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
      { label: "Colour", value: "Creamy White" },
      { label: "Type", value: "Unhulled / Natural" },
      { label: "Purity", value: "≥ 99.5%" },
      { label: "Moisture", value: "≤ 6.0%" },
      { label: "Foreign Matter", value: "≤ 0.05%" },
      { label: "Broken Seeds", value: "≤ 1.0%" },
      { label: "Oil Content", value: "48–50%" },
      { label: "Taste & Aroma", value: "Rich, stronger nutty aroma" },
      { label: "Seed Size", value: "Approx. 2–3 mm" },
      { label: "Ideal For", value: "Oil extraction, bakery, food processing" },
      { label: "Shelf Life", value: "12 Months from Packing" },
      { label: "Packing", value: "25 kg / 50 kg PP Bags or as per requirement" },
    ],
    packaging: "25 kg / 50 kg PP bags, or as required.",
    confirmed: true,
  },
]

export function getProduct(slug: string | undefined) {
  return products.find((product) => product.slug === slug)
}

export function relatedProducts(slug: string) {
  return products.filter((product) => product.slug !== slug)
}
