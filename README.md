# Stan Creatives

Editorial merchandise storefront and order-management platform.

## Stack
- React + Vite
- Supabase Auth, PostgreSQL, Storage and Edge Functions
- KES as operating currency; USD display support
- M-Pesa and card payment methods (gateway credentials and callbacks required before live transactions)

## Local setup
1. Install Node.js 22+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
5. Run `npm run dev`.

Only the Supabase publishable key belongs in browser code. Never expose service-role keys, M-Pesa secrets, or card-gateway secrets in Vite variables. Privileged operations must run in Edge Functions.

## Database
The Stan Creatives Supabase project has a dedicated schema for profiles, products, variants, inventory movements, orders, order items, payment records, custom design requests, approvals, shipments, status history and store settings. Row Level Security is enabled. Staff/admin roles are assigned by a trusted administrator; public signup always creates a customer profile.

## Deployment
The GitHub Actions workflow builds feature branches and pull requests. Configure the two repository Actions variables above before enabling deployment. Production deployment should be added only after the target hosting environment and custom domain are confirmed.

## Payment launch checklist
M-Pesa Daraja credentials, callback URL and production shortcode are required. Card processing requires a selected gateway account and webhook secret. Verify provider callbacks server-side before marking an order paid. Do not fulfil orders based only on a browser redirect.
