# Mamdani Store | Custom storefront concept

A responsive Next.js storefront inspired by the layout of the reference screenshot. All product art is newly authored SVG and represents **fictional demonstration merchandise**, not authorized products. The website does not process payments, orders, or email signups.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Deployment

Push this folder to a GitHub repository, import it into Vercel as a Next.js project, and deploy. The Vercel production domain should only be attached after branding and operator authorization are confirmed.

## Before taking real orders

1. Replace the illustrated demonstration products, descriptions, prices, and visual identity with authorized material.
2. Build secure server-side Stripe Checkout sessions. Never trust client-provided product prices. Configure and test signed Stripe webhooks for order status.
3. Add persistent product/inventory/order records, an authenticated admin, tax/shipping calculation, and fulfillment integrations.
4. Add verified contact information, privacy/terms, refund policy, and applicable political merchandise disclosures.
5. Connect newsletter forms to an opt-in email service and document consent.

**Important:** This is a functional visual demo, not a production-ready commerce backend. Cart contents are stored in the browser's localStorage.