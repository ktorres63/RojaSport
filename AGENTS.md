<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

## Project

Develop a modern, responsive sportswear e-commerce website for ROJASPORT.

Stack:
- Next.js
- TypeScript
- Tailwind CSS
- pnpm

The website includes a landing page, catalog, shopping cart, and WhatsApp checkout. No online payments.

## Brand Identity

Use the following palette:

| Color | Hex | Usage |
|---|---|---|
| Crimson | #9E1B1E | Primary CTA, active links |
| Dark Crimson | #5C0B10 | Hover, hero, dark accents |
| Rust | #8A452B | Badges, subtle borders |
| Wood | #6E4B32 | Secondary details |
| Light Background | #F5F3F0 | Catalog and product pages |
| Dark Surface | #262322 | Header, footer, hero |
| Primary Text | #171515 | Headings and body |
| Muted Text | #A8A29E | Secondary text and dividers |

Keep catalog backgrounds light so products stand out. Use crimson sparingly for primary actions.

## Design

Create a premium, modern sportswear experience.

- Strong typography and product photography.
- Mobile-first responsive layouts.
- Consistent spacing and reusable components.
- Subtle, purposeful animations.
- Avoid generic templates and excessive gradients.

## Pages

### Landing Page `/`

Include:
- Header and navigation.
- Hero with catalog CTA.
- Featured categories and products.
- Brand benefits.
- Footer with contact and social links.

### Catalog `/catalog`

Include:
- Product grid.
- Category filters.
- Product details.
- Size and color selection.
- Stock status.
- Add-to-cart functionality.

## Products

Centralize product data in `src/data/products.ts`.

Each product should include ID, name, description, price, image, category, sizes, colors, and stock status.

Use mock data initially.

## Shopping Cart

Customers must be able to:
- Add and remove products.
- Change quantities.
- Select sizes and colors.
- View subtotal.
- Review and clear the cart.

Different size or color variants must be separate cart items.

Persist the cart using localStorage. Access browser APIs only on the client and prevent hydration errors.

## WhatsApp Checkout

Generate a WhatsApp message containing:
- Product names.
- Quantities.
- Sizes and colors.
- Unit prices.
- Subtotal.

Use:

`https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE`

Store the number in `NEXT_PUBLIC_WHATSAPP_NUMBER`.

Create a reusable utility in `src/lib/whatsapp.ts`.

Use `encodeURIComponent()`. Do not hardcode the phone number in multiple components.

WhatsApp checkout starts a conversation; it does not confirm payment or order completion.

## Code Guidelines

- Use strict TypeScript and avoid `any`.
- Prefer Server Components.
- Use Client Components only when necessary.
- Keep cart logic centralized.
- Avoid unnecessary dependencies.
- Use semantic HTML and accessible controls.
- Use Next.js Image when appropriate.
- Follow existing project conventions.
- Do not overwrite working functionality unnecessarily.

## Workflow

Before coding:
1. Inspect the project structure.
2. Read the relevant Next.js documentation in `node_modules/next/dist/docs/`.
3. Review existing components and configuration.
4. Plan the smallest reasonable implementation.

After coding:
1. Run TypeScript checks.
2. Run available lint commands.
3. Test affected functionality.
4. Verify mobile and desktop layouts.
5. Report completed work and remaining issues.

## Constraints

- No payment gateway.
- No authentication.
- No database or backend unless requested.
- No admin dashboard unless requested.
- No automatic Git commits.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
