# Hundred storefront

Static HTML, CSS and JavaScript for Hundred. Instrument Serif, Manrope, pastel product colors, fruit illustrations and the original Hundred mark remain the brand foundation.

## Run locally

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. There is no build step.

## Files

- `index.html`: original full-screen hero, product discovery, shopping by moment, brand story, full lineup, Studio Stack, routine guide and FAQ.
- `storefront.css`: shared page design and responsive styles.
- `product.html`: product details, flavor selection, quantity control and related products.
- `products.js`: shared product data, bag validation, currency formatting and Studio Stack pricing.
- `images/`: existing approved product imagery. Preserve opaque containers when preparing cutouts.

The hero moves horizontally, with a small turn around the vertical axis. Products stay upright. It supports next/previous, swipe, keyboard controls, pause and reduced motion. Shop now opens the visible product without adding it to the bag.

The design uses product-led shopping, clear category entry points and an editorial brand section. All copy is original to Hundred. It does not use fabricated sales rankings, reviews, founder stories or subscriber benefits.

## Validation

```sh
node --test tests/cart.test.cjs
```

The December 16, 2026 redesign was also exercised with a temporary DOM harness across the homepage and all current product pages. This covered filters, carousel state, pause, reduced motion, add-to-bag behavior, quantities, cross-page bundle totals and stale saved carts. JavaScript syntax, unique HTML IDs, anchor targets and product-image references were checked. Browser visual review was unavailable in that session; DOM checks do not verify rendered layout.

## Launch state

The bag is stored locally. Checkout is not connected. Do not imply successful payment, email signup or subscription enrollment. The homepage does not collect email addresses until a real signup service is available.

Supliful remains the source of truth for product ingredients, servings, directions, warnings and label claims. This design pass rewrites marketing descriptions using the existing catalog; it does not verify or replace formula records. Keep the real business address and contact information unset until supplied.
