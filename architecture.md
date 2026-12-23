# Architecture & Design

## Product architecture
A client-only React/Vite storefront runs on the existing static Webdev runtime. The existing React app structure is retained; the homepage keeps game selection, package selection, Player ID entry, order summary, and demo QR preview in local component state. No server, database, persistence, authentication, checkout provider, or payment integration is enabled. `public/manus-routes.json` documents the home route. The existing static build/start configuration is retained.

## Design direction — Neon Dropzone
- **Movement:** contemporary esports editorial, using sharp panel cuts and kinetic HUD details rather than copying SEAGM's commerce layout.
- **Principles:** make the next action obvious; treat useful game/package data as the visual focus; keep mobile checkout compact; clearly distinguish preview features from real services.
- **Color:** deep graphite/blue-black grounds the page, warm off-white carries reading surfaces, and electric lime marks active choices and calls to action. Small muted amber details add a restrained Indian gaming-market cue.
- **Layout:** asymmetrical wide hero followed by a two-column shop dashboard on desktop, collapsing into a vertical mobile flow; the summary stays clearly visible near the package chooser.
- **Signature elements:** a segmented lime status rail, angled pixel/reticle motifs, and concise status chips.
- **Interaction:** direct selection feedback; compact animated selection highlight; form validation before opening a checkout-preview dialog; obvious route back to edit selections.
- **Animation:** subtle background drift and short opacity/translate transitions only; honor `prefers-reduced-motion` and avoid performance-heavy effects.
- **Typography:** Rajdhani for display/headings, system sans for body and UI, with clear numerical prices.
- **Brand essence:** a quick, sharp top-up stop for Indian mobile gamers; energetic, straightforward, gamer-first.
- **Brand voice:** short, confident, helpful. Example lines: “Load up. Drop in.” and “Pick a pack, enter your Player ID, review your demo order.”
- **Wordmark:** custom two-slash S-shaped lime mark alongside SURAj / TOP-UP wordmark; not an imitation of game marks.
- **Ownable color:** electric lime `#B7F34A`.

## Assets and content
A custom panoramic, non-branded game-arena illustration is used only in the hero. Product cards are rendered as precise HTML/CSS UI, not baked text in images. Product/game names are used descriptively; no official game marks or affiliation claims are added.

## Operational constraints
The preview has demo INR price points and a graphic QR placeholder that cannot be scanned or paid. Order data stays in browser memory and is not sent to a server. Before real launch, the owner must provide verified prices, merchant/payee details, payment integration and confirmation handling, fulfillment process, support contact, and legal/terms content.