# Stan Creatives

Editorial merchandise storefront and order-management platform.

## Platform
- React + Vite storefront
- Supabase is the sole application backend: Auth, PostgreSQL, Row Level Security and private Storage
- KES operating currency with approximate USD display support
- Manual M-Pesa Till / Paybill verification; no payment gateway integration

There is no Appwrite SDK, Appwrite client, Appwrite setup script or Appwrite backend dependency in this project.

## Local setup
1. Install Node.js 22+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
5. Run `npm run dev`.

Only the Supabase publishable key belongs in browser code. Never expose service-role keys or payment secrets in Vite variables.

## Supabase
The dedicated Stan Creatives Supabase project contains profiles, products, variants, inventory movements, orders, order items, payment records, custom design requests, approvals, shipments, status history and store settings. Row Level Security is enabled. Public signups default to customer.

Project: https://supabase.com/dashboard/project/reqxtwbdzcglpouvhtrs

## Admin access
Primary admin: **johnotienoodhiambo7@gmail.com**

This account has already been promoted to the `admin` role in the Stan Creatives Supabase project. Sign in through **ADMIN LOGIN** on the storefront using the password for this Supabase Auth account. If the website is not yet updated, deploy the latest `main` branch first.

## Manual M-Pesa workflow
Checkout records each order as awaiting manual payment verification. The business shares verified Till or Paybill details with the customer. Staff checks the merchant statement, then uses **CONFIRM TILL / PAYBILL PAYMENT** in the dashboard. This records a manually verified payment and confirms the order. Never confirm payment based only on a screenshot or browser message.

The payment settings currently contain a **TEST PLACEHOLDER** only. No real Till/Paybill number is configured or displayed. Replace the placeholder with verified business details before accepting live payments.

## Build and deployment
GitHub Actions runs a Vite production build for pushes to `main`, feature branches and pull requests. The workflow does not deploy the website by itself. Configure the chosen hosting provider to build from `main` using:
- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 22
- Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`

The application backend remains Supabase regardless of which static host serves the built frontend.
