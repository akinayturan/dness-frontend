# Theme verification — 2026-10-21

## Passed locally

- Next.js production build and TypeScript checking.
- Homepage, collection and static product route generation.
- Prepared standalone server starts successfully on localhost, with public files and static assets included.
- Desktop homepage and 390 px mobile homepage, product detail and cart visual review.
- Mobile document width equals viewport width (320 px and 390 px); no horizontal page overflow.
- Mobile menu navigation into the jewelry category shows the two jewelry fixtures.
- Ascending price sorting places the TRY 190 bracelet before the TRY 390 earrings.
- Turkish search `ışıl` matches the bracelet; header search `biber` navigates to `/urunler?q=biber` and shows the earrings.
- Empty cosmetics category has a reset-filters action that restores the catalog.
- Product gallery switches to the second local bracelet image.
- Favorite selection is retained across navigation and page reload.
- Adding the bracelet opens the cart, quantity 2 totals TRY 380, and the line survives a reload.
- Removing the final cart line shows the empty-cart state.
- Checkout remains disabled and the preview limitation is shown in the cart.

## Not verified / not implemented

No production deployment, backend, live inventory, admin authentication, actual checkout, order creation or iyzico connection exists in this phase. Reference project deployment configuration was inspected, but Dness server provisioning is not assumed. CI status is separate from local build results.

The product text and prices are presentation fixtures. Product material, shipping and return policies must be supplied before sales launch.
