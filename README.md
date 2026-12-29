# AI Commerce Day 1 — Storefront & Paywall Module

Simple, production-ready storefront for an autonomous AI commerce system.

**You only add environment variables and deploy to Vercel.** Everything else is done.

## What this is

- Clean HTML-style landing page and shop (Next.js, but looks like plain HTML)
- Catalog of 3 digital products (one-time + subscription)
- Stripe Checkout paywall (hosted by Stripe — no card data on your server)
- Config via environment variables (store name, tagline, emails, Stripe keys)
- Ready for GitHub + Vercel

Later modules (agents, email, accounting, etc.) will plug into the APIs this exposes.

## Deploy in 3 steps

1. Fork or clone this repo.
2. In Vercel: Import Project → select this repo.
3. Add these Environment Variables in Vercel Project Settings:

| Variable | Example / How to get |
|----------|----------------------|
| `NEXT_PUBLIC_STORE_NAME` | AI Commerce Store |
| `NEXT_PUBLIC_STORE_TAGLINE` | Simple autonomous digital products. |
| `NEXT_PUBLIC_APP_URL` | https://your-app.vercel.app |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | you@domain.com |
| `STRIPE_SECRET_KEY` | From Stripe Dashboard → Developers → API keys (sk_test_... or sk_live_...) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | pk_test_... or pk_live_... |
| `ACCESS_TOKEN_SECRET` | Any random 32+ character string (openssl rand -hex 32) |

Then Redeploy.

That's it. You are the legal owner and emergency override. Agents handle the rest.

## Local test

```bash
cp .env.example .env.local
# Fill in Stripe test keys
npm install
npm run dev
```

## Architecture notes (Day 1 of the full system)

This is the public Commerce + Customer-facing layer. Future agents (Pricing, Marketing, Support, etc.) will call the same product catalog and checkout endpoints.

See the full module specification in the conversation or future MODULE.md.

## License

MIT — use freely for your autonomous commerce company.