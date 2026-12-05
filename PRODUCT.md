# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary shoppers are gym-goers in Arequipa, Peru buying training gear: people who train regularly and want comfortable, durable workout clothes. They browse mostly on phones and want a clear, quick path from product to questions and ordering. Secondary audiences have not been confirmed.

## Product Purpose

ROJASPORT is a multi-brand sportswear storefront in Arequipa, Peru. It sells clothing from YoungLA and Gymshark and lets shoppers see the selection, judge fit and stock, then start an order with a real person. Success means a shopper finds the right product and starts a WhatsApp conversation without confusion or friction.

## Positioning

A local Arequipa retailer of YoungLA and Gymshark that closes orders through easy, direct WhatsApp conversation. Personal service and a short path from interest to a real reply are the differentiators, not manufacturing or a payment platform.

## Operating Context

- Shoppers browse in Spanish on phones, typically outside a desktop setting.
- Stock comes from third-party brands (YoungLA and Gymshark); the shop does not design or manufacture the garments.
- An order is not completed on the site: checkout composes a WhatsApp message the shopper sends to the store, which continues the conversation.
- Fit, availability, pickup, and payment details are settled in that chat.
- The shop does not ship. Orders are collected in store in Arequipa; the exact address and pickup hours are not yet in the site.

## Capabilities and Constraints

- Landing page, catalog with category filters, product detail pages, and a cart.
- A brands strip on the home page shows the YoungLA and Gymshark marks.
- Cart holds size and color variants as separate items, persists in the browser, and supports quantity changes, removal, and clearing.
- Checkout generates a WhatsApp message with product names, quantities, sizes, colors, unit prices, and subtotal, using `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- No online payment, no accounts or login, and no backend or database.
- Product data is placeholder/mock data for now; real catalog, prices, photos, and stock arrive later.
- Spanish is the storefront language.
- Prices are shown in Peruvian soles (PEN).

## Brand Commitments

- Name: ROJASPORT.
- Voice: Spanish, direct and personal; service-oriented rather than corporate.
- Third-party marks: YoungLA and Gymshark are shown as brands the store sells. Use them nominatively; never imply an official partnership, distributorship, or that ROJASPORT manufactures those garments.
- Palette and brand identity are defined in `AGENTS.md` (crimson primary actions, dark surfaces, light catalog backgrounds, muted accents). Treat it as binding until the user changes it.

## Evidence on Hand

- Mock product records in `src/data/products.ts` for 11 YoungLA garments, using the photos in `public/images/pantalon1-6.jpeg` and `polo1-5.jpeg`.
- Brand marks in `public/gymshark.jpg` and `public/younglaLogo.png`, processed into `public/images/brand-gymshark.png` and `public/images/brand-youngla.png`.
- Prices are confirmed by the owner (pants S/ 185, one wide-leg at S/ 245, polos S/ 90). Stock, sizes, and descriptions are still provisional.
- Placeholder imagery in `public/`.
- No real customer testimonials, press, benchmarks, or verified product photography. Future work must not invent them.

## Product Principles

- Make the next step obvious: from browsing to choosing a variant to starting the WhatsApp conversation.
- Keep the human in the loop; never imply the site confirms payment or completes an order.
- Attribute products to their real brand; never present third-party garments as ROJASPORT-made or imply an official partnership.
- Show fit and availability clearly enough that the chat starts informed.
- Keep the catalog easy to scan on a phone before adding detail.
- Be honest about what is still placeholder.

## Accessibility & Inclusion

No product-specific accessibility requirement has been established beyond the project's general accessible-controls and semantic-HTML guidance.
