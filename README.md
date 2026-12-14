# AIM Universal LLP

A static marketing site for AIM Universal LLP, an Indian agricultural export business. It introduces turmeric fingers, groundnuts, onion powder and sesame seeds, and routes enquiries to WhatsApp or a configurable form endpoint.

## Develop

```bash
npm install
npm run dev
```

The dev server prints a local URL. Open that in a browser.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` typechecks the project and writes a static site to `dist/`.

## Deploy on Vercel

1. Push this folder to a Git repository.
2. In Vercel, import the repository. The framework preset is Vite.
3. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. `vercel.json` rewrites unknown paths to `index.html` so the product, contact and legal routes work on refresh.

The canonical domain used in metadata is `https://theaimuniversal.com/`.

## Contact form

By default the enquiry form does not pretend to send email. Submit opens WhatsApp (`+91 9146932999`) with the visitor’s message filled in. They still have to press send.

To deliver the form to an inbox instead, set `VITE_FORM_ENDPOINT` in the Vercel project (or in a local `.env` file, copied from `.env.example`) to a service that accepts a JSON POST, such as Formspree:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/your-id
```

Redeploy after changing it. The site shows a received message only when that endpoint returns a successful response.

The published phone number is `+91 9146932999`. An official email address is intentionally left as “to be confirmed” until the business provides one. Product specifications that were not supplied — moisture, purity, curcumin percentage, mesh, packing weights, shelf life — are marked **To be confirmed** and should be edited in `src/data/products.ts` when they exist.

## Photographs

Field photographs are from Pexels and Unsplash. Turmeric and sesame photographs are from Wikimedia Commons (CC0). The groundnut photograph is from Wikimedia Commons under [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Roasted_Peanuts_with_shell.jpg). They illustrate the crops and landscapes. They are not photographs of a specific AIM Universal shipment.
