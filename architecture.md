# Architecture & Design

## Product architecture
A client-only React/Vite storefront runs on the existing static Webdev runtime. The homepage keeps game selection, package selection, Player ID entry and order review in browser state. A committed, locally generated PNG encodes the owner-provided UPI URI with VPA `suraj41999@fam` and INR currency but no amount; the modal presents that scannable code and a copyable VPA. It does not verify the recipient name, construct an amount-specific intent, detect payment, store orders, or trigger fulfillment. Server, database and checkout-provider resources remain disabled. `client/public/manus-routes.json` documents the home route.

## Design direction — Neon Dropzone
Contemporary esports editorial design with sharp panel cuts and kinetic HUD details rather than a copied commerce layout. Deep graphite anchors the experience; warm off-white keeps information readable; electric lime identifies selections and calls to action. Use the asymmetrical hero and compact desktop purchase dashboard, then collapse into a vertical mobile flow. Keep package data legible, interactions direct, and animations short and reduced-motion-aware. Typography pairs Rajdhani display headings with DM Sans body text. The brand voice is concise and gamer-first; the custom lime mark and SURAJ DROP wordmark are independent of game marks.

## Assets and content
The hero uses original, non-branded arena art when available, with local BGMI art fallback. Product/game names are descriptive only. The generated UPI QR is a payment intent to the provided VPA; all prices in the current catalog remain provisional until confirmed. The 460-unit BGMI bonus is not applied yet because BGMI's currency is UC, not diamonds, and the intended offer wording needs confirmation.

## Operational constraints
QR scans initiate a blank-amount UPI intent only; no payment provider or recipient-name verification is connected. The preview does not confirm payments or fulfill top-ups. Before a public sale, confirm every final merchant price/offer, recipient display name, payment confirmation process, fulfillment source, support details and terms.