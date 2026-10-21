# Dness Butik storefront

Next.js App Router and TypeScript storefront theme for Dness Butik. Warm ivory, burgundy and powder pink styling, with Turkish content and local product imagery from the existing storefront.

## Run locally

Requires Node.js 22.13+ and npm.

```sh
cd /Users/akinayturan/httpdocs/dness/dness-frontend
npm ci
npm run dev
```

Open http://127.0.0.1:3015. For a production build:

```sh
npm run build
npm run start
```

The `robinsoft` CI runner uses Bun, matching the Pearson deployment convention:

```sh
bun install --frozen-lockfile
bun --bun run build
bun --bun run typecheck
```

Both lockfiles describe the same initial dependency set. Keep them synchronized when changing dependencies.

## Included

- Homepage, collection, product details, favorites, about/store and 404 pages.
- Category filtering, Turkish text search and price sorting.
- Product gallery, quantity selection and cart drawer.
- Cart and favorites stored in this browser using `localStorage`.
- Responsive layouts, keyboard focus styling, native modal focus handling and reduced motion support.
- Local fonts, font licenses and product image source records in `docs/assets.json`.

## Preview limitations

This is a theme preview, not a sales system. The six products and their prices are snapshot fixtures in `src/lib/catalog.ts`, not a live Trendyol feed. There is no backend, authentication, live stock, checkout, payment collection or order creation. The cosmetics category intentionally has an empty state until its real product data is supplied. The gift selection reuses the demo catalog. The wordmark is a typographic theme proposal, not a supplied official logo.

Search engines are blocked through Next.js robots metadata while this remains a preview. No production canonical hostname is assumed. Shipping and returns are not presented as finalized policies.

## Structure

```text
src/app/                 Routes, metadata and global styles
src/components/          Store state, site shell and catalog components
src/lib/catalog.ts       Typed catalog fixtures and TRY formatting
public/images/           Local product and collection photos
public/fonts/            Self-hosted fonts and OFL licenses
docs/                    Asset provenance, deployment and verification notes
```

## Next phases

1. Review theme and replace editorial text/wordmark where needed.
2. Add a separate admin using the Pearson Tabler theme conventions.
3. Add the Dness API and product, variant, inventory and order persistence, using Panda as a commerce reference.
4. Integrate iyzico after merchant onboarding; verify signed notifications and server-side payment results before confirming orders.

No credentials or customer data from either reference project are included.
