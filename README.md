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


## Admin access bootstrap
1. Create the first staff user in Supabase Dashboard → Authentication → Users (invite the chosen admin email).
2. Once the user has accepted and signed in at least once, run this SQL in the Stan Creatives SQL Editor, replacing the email:
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'ADMIN_EMAIL_HERE');
   ```
3. Open the storefront and select **ADMIN LOGIN**. Staff roles can be set to `staff` using the same profile table. Public signups default to `customer`; users cannot promote themselves.
4. Add the GitHub Actions repository variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for CI builds.

## Manual M-Pesa workflow
Checkout records the order as awaiting manual payment verification. Stan Creatives shares its Till or Paybill details with the customer after the order is received. Staff checks the transaction in the merchant statement, then uses **CONFIRM TILL / PAYBILL PAYMENT** in the order dashboard. This records a manually verified payment and moves the order to confirmed. Never mark payment confirmed based only on a customer screenshot or browser message.

The Till/Paybill number and account name have not been supplied yet, so the site does not invent or display payment details. Add them to customer communications before accepting live orders.

## Current operational notes
- Guest checkout and custom design request submission use database RPC functions with server-calculated product prices.
- Custom artwork is stored in a private Storage bucket with a 10 MB upload limit and allowed image/PDF formats.
- The admin dashboard requires a pre-created Supabase Auth user with an admin/staff profile role.
- Production deployment remains separate from the feature branch. Review and merge the branch after build and manual QA.
