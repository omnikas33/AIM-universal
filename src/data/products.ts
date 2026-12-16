export type SpecRow = {
  label: string
  value: string
}

export type Variety = {
  id: string
  name: string
  summary: string
  specs: SpecRow[]
}

export type Comparison = {
  feature: string
  hulled: string
  natural: string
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
  varieties?: Variety[]
  comparison?: Comparison[]
}

export const products: Product[] = [
  {
    slug: "turmeric-finger",
    name: "Turmeric Finger",
    short: "High curcumin content, vibrant natural colour and excellent quality.",
    overview:
      "Turmeric finger is the dried rhizome, offered whole for buyers who want the spice before it is milled. Colour and curcumin are real buying points for this crop. A numeric specification for curcumin, moisture and grade has not been supplied yet, so those lines stay open.",
    points: ["Whole dried turmeric fingers", "Indian origin", "Vibrant natural colour", "Curcumin stated with the lot, once supplied"],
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
    packaging: "Bag type, weight and labelling are agreed for each order. A packing sheet has not been supplied for turmeric yet.",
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
    alt: "A wooden bowl of raw peanuts without shells",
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
    alt: "A wooden bowl of white onion powder with white onions behind it",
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
    slug: "sesame-seeds",
    name: "Sesame Seeds",
    short: "Hulled and natural white sesame, cleaned and graded for export.",
    overview:
      "Two white sesame varieties. Hulled seed has the outer husk removed, for a bright white colour and a mild taste suited to tahini, bakery and confectionery. Natural seed keeps the husk, with a creamy colour and a stronger nutty taste for oil extraction, bakery and food processing. Both are listed at 25 kg or 50 kg PP bags, with a shelf life of 12 months from packing.",
    points: [
      "Hulled white and natural white",
      "Purity from 99.5%",
      "Oil content around 48–52%",
      "Seed size about 2–3 mm",
      "25 kg or 50 kg PP bags",
    ],
    image: "/images/sesame.webp",
    alt: "A wooden bowl heaped with creamy white sesame seeds",
    secondaryImage: "/images/sesame-hulled.webp",
    secondaryAlt: "Bright white hulled sesame seeds in a wooden bowl",
    specs: [],
    varieties: [
      {
        id: "hulled",
        name: "Hulled white sesame",
        summary: "Outer husk removed. Bright white, smooth, and mild.",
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
      },
      {
        id: "natural",
        name: "Natural white sesame",
        summary: "Husk intact. Creamy white, crunchy, and richer in flavour.",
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
      },
    ],
    comparison: [
      { feature: "Colour", hulled: "Bright white", natural: "Creamy white" },
      { feature: "Texture", hulled: "Soft and smooth", natural: "Crunchy" },
      { feature: "Taste", hulled: "Mild, delicate nutty aroma", natural: "Richer, stronger nutty aroma" },
      { feature: "Outer skin", hulled: "Removed", natural: "Retained" },
      { feature: "Ideal for", hulled: "Tahini, bakery, confectionery", natural: "Oil extraction, bakery, food processing" },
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
