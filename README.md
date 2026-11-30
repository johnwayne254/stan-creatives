# Stan Creatives

Editorial merchandise storefront and order-management platform.

## Stack
- React + Vite
- Supabase Auth, PostgreSQL, Storage and Edge Functions
- KES as operating currency; USD display support
- Manual M-Pesa Till / Paybill verification (no payment gateway integration at this stage)

## Local setup
1. Install Node.js 22+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
5. Run `npm run dev`.

Only the Supabase publishable key belongs in browser code. Never expose service-role keys or payment secrets in Vite variables.

## Database
The dedicated Stan Creatives Supabase project contains profiles, products, variants, inventory movements, orders, order items, payment records, custom design requests, approvals, shipments, status history and store settings. Row Level Security is enabled. Public signups default to customer.

## Admin access bootstrap
Primary admin email: **johnotienoodhiambo7@gmail.com**

1. In Supabase Dashboard → Authentication → Users, invite `johnotienoodhi@gmail.com`.
2. After the invited user accepts and signs in once, run this SQL in the Stan Creatives SQL Editor:
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (
     select id from auth.users
     where email = 'johnotienoodhi@gmail.com'
   );
   ```
3. Open the storefront and select **ADMIN LOGIN**.
4. Add GitHub Actions repository variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for CI builds.

The connected tools do not provide a safe Auth invitation action here, so the invite must be sent from the Supabase Dashboard. Do not share an account password in chat.

## Manual M-Pesa workflow
Checkout records each order as awaiting manual payment verification. The business shares verified Till or Paybill details with the customer. Staff checks the merchant statement, then uses **CONFIRM TILL / PAYBILL PAYMENT** in the dashboard. This records a manually verified payment and confirms the order. Never confirm payment based only on a screenshot or browser message.

The payment settings currently contain a **TEST PLACEHOLDER** only. No real Till/Paybill number is configured or displayed. Replace the placeholder with the verified business details before accepting live payments. Do not use a random live shortcode.

## Deployment and launch
The GitHub Actions workflow builds feature branches and pull requests. Production deployment remains separate from the feature branch. Review the pull request, confirm a successful build, complete manual QA, then merge and deploy to the selected hosting environment.

## Current operational notes
- Guest checkout and custom design request submission use database RPC functions with server-calculated product prices.
- Custom artwork is stored in a private Storage bucket with a 10 MB upload limit and allowed image/PDF formats.
- The admin dashboard requires the invited Auth user to be promoted to the admin role using the SQL above.
- KES is the operating currency; USD display is approximate and currently uses a 130 KES/USD reference rate.
