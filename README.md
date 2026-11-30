# Catálisis redesign preview

An independent Astro and Tailwind CSS redesign of [Catálisis](https://www.creacatalisis.com/), a handmade jewelry line by Catalina Paz. The preview includes the complete 54-piece public catalog and individual product pages. Product details and photography come from the original Wix storefront.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Builds download and optimize the original Wix images from the source manifest. Cloudflare Pages uses `npm run build` and publishes `dist`. The preview sends noindex directives. For confidential sharing, protect the deployment with authentication such as Cloudflare Access before distributing the URL. The GitHub repository itself is public.

## Catalog and contact

The catalog reflects the public Wix site at the time of import. In-stock product buttons open the matching live Wix product page for inventory, choices, cart, and checkout. Contact links open an email draft or the existing Wix contact form. This static preview never submits an order or collects form data.

## Rebuild in classic Wix Editor

Use strips for the announcement, two-column hero, maker story, and custom-jewelry callout. Connect the featured grid and shop page to Wix Stores galleries. Apply the product detail layout to Wix Stores’ product page and use the live availability and checkout tools. Rebuild the FAQ with simple heading and text blocks, and retain the native contact form. Use the mobile editor to stack split strips and set the catalog to two columns.
