# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary shoppers are gym-goers in Arequipa, Peru buying training gear: people who train regularly and want comfortable, durable workout clothes. They browse mostly on phones and want a clear, quick path from product to questions and ordering. Secondary audiences have not been confirmed.

## Product Purpose

ROJASPORT is a storefront for a sportswear shop in Arequipa, Peru. It exists to let shoppers see the collection, judge fit and stock, and start an order with a real person. Success means a shopper finds the right product and starts a WhatsApp conversation without confusion or friction.

## Positioning

A local Arequipa sportswear brand that closes orders through easy, direct WhatsApp conversation. Personal service and a short path from interest to a real reply are the differentiators, not scale or a payment platform.

## Operating Context

- Shoppers browse in Spanish on phones, typically outside a desktop setting.
- An order is not completed on the site: checkout composes a WhatsApp message the shopper sends to the store, which continues the conversation.
- Fit, availability, pickup, and payment details are settled in that chat.
- The shop does not ship. Orders are collected in store in Arequipa; the exact address and pickup hours are not yet in the site.

## Capabilities and Constraints

- Landing page, catalog with category filters, product detail pages, and a cart.
- Cart holds size and color variants as separate items, persists in the browser, and supports quantity changes, removal, and clearing.
- Checkout generates a WhatsApp message with product names, quantities, sizes, colors, unit prices, and subtotal, using `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- No online payment, no accounts or login, and no backend or database.
- Product data is placeholder/mock data for now; real catalog, prices, photos, and stock arrive later.
- Spanish is the storefront language.
- Prices are shown in Peruvian soles (PEN).

## Brand Commitments

- Name: ROJASPORT.
- Voice: Spanish, direct and personal; service-oriented rather than corporate.
- Palette and brand identity are defined in `AGENTS.md` (crimson primary actions, dark surfaces, light catalog backgrounds, muted accents). Treat it as binding until the user changes it.

## Evidence on Hand

- Mock product records in `src/data/products.ts` (names, prices, sizes, colors, stock, specs).
- Placeholder imagery in `public/`.
- No real customer testimonials, press, benchmarks, or verified product photography. Future work must not invent them.

## Product Principles

- Make the next step obvious: from browsing to choosing a variant to starting the WhatsApp conversation.
- Keep the human in the loop; never imply the site confirms payment or completes an order.
- Show fit and availability clearly enough that the chat starts informed.
- Keep the catalog easy to scan on a phone before adding detail.
- Be honest about what is still placeholder.

## Accessibility & Inclusion

No product-specific accessibility requirement has been established beyond the project's general accessible-controls and semantic-HTML guidance.
