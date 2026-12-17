# Hundred product expansion

The existing storefront has nine products. No new formulas, prices, serving sizes, warnings or mockups have been invented in this pass.

The homepage is prepared to replace AM with SPARK in the hero and before-class routine as soon as a verified SPARK record is added to `products.js`. Until then, the current products continue to render. AM stays in the full shop grid and its existing Studio Stack bundle.

For the first verified SPARK entry:

1. Use `group: 'spark'`. Prefer `id: 'spark-strawberry'` for Strawberry Shortcake, matching the existing label config.
2. Set `when: 'before'`, `word: 'SPARK'`, the confirmed flavor and product name, and the existing pastel design color.
3. Fill all product facts from that specific Supliful product, including ingredients, serving size, suggested use and warnings. Verify caffeine and sweetener wording. Do not copy the old no-artificial-sweeteners claim if the formula contains sucralose.
4. Supply the real approved front mockup as `img` and other downloaded views in `gallery`. Remove only the surrounding background, retaining an opaque pale container.
5. Set the intended retail price explicitly. Supliful's production cost is not the retail price.

The hero prefers Strawberry Shortcake if present, otherwise the first SPARK entry. Optional `heroArt` can specify seven keys from the existing `piece()` illustration library for other flavors. Strawberry Shortcake uses the existing strawberry, cut strawberry and cream illustrations by default. Other flavors get neutral decorative artwork until their illustration choices are supplied.

Only one SPARK flavor appears in the routine. All verified SPARK entries appear in the shop. AM remains in the shop and before-class shop filter, while the routine's AM slot switches to SPARK.

The hero's Shop now button now opens the product currently being shown.

The existing label artwork and review pages are in the `hundred-labels` repository. GREENS, CORE and REST must also have facts and mockups verified before they are added here. Browser controls were unavailable during the December 16, 2026 repository pass, so the live Supliful product state remains unchecked.
