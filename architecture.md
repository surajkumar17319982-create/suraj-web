# Architecture & Design

## Product architecture
A client-only React/Vite storefront runs on the existing static Webdev runtime. The homepage holds game/package selection, Player ID entry and review state in the browser. A committed local QR image encodes the user-provided UPI URI (`upi://pay?pa=suraj41999%40fam&cu=INR`) with no amount. The checkout displays that QR and the copyable VPA. No server, database, payment provider, payment-status verification, order persistence or fulfillment endpoint is enabled. The root route is documented in `client/public/manus-routes.json`.

## Design direction — Neon Dropzone
Contemporary esports editorial design with sharp panel cuts and HUD details rather than a copied commerce layout. Deep graphite anchors the experience; warm off-white keeps information readable; electric lime marks selections and calls to action. The asymmetrical hero leads into a compact purchase dashboard that collapses vertically on mobile. Rajdhani display typography pairs with DM Sans body text. Use concise gamer-first copy, simple interactions, reduced-motion-aware transitions, and the independent lime SURAJ DROP mark.

## Catalog and offer rules
Display +460 bonus UC on every BGMI pack and +460 bonus diamonds on every Free Fire pack. BGMI denomination/price reference values reflect the Swag listing fetched 24 Dec 2026; those are reference/base seller rates, not an approved final merchant price list. Free Fire pack quantities are retained as unverified options and rupee values stay “Price pending” because the reviewed India seller page provides rupee-denominated Google Play balance vouchers, not a fixed 460-diamond direct price. Do not claim delivery until the owner confirms actual supply and promotion terms.

## Operational constraints
The amount-free UPI QR opens a blank-amount payment intent to the supplied VPA; the website cannot verify the account-holder name, payment or delivery. Prices and fulfillment are not yet approved. No external transaction is made by the site itself.