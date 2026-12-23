# Security

Report security issues to support@pakbazaarstore.com. Please do not test against customer data.

## Server-side checks still required in Supabase (cannot be fixed in this static repo)

- Enable Row Level Security on every table (orders, profiles, reviews, newsletter, contact). Anonymous users must only INSERT orders and must never SELECT/UPDATE/DELETE other customers' orders.
- Validate order totals, item prices, quantities and coupon discounts server-side (database trigger, RPC or Edge Function). Client-sent totals and coupon codes in app.js must never be trusted for fulfilment.
- Rate-limit order, OTP, login and coupon attempts server-side; enable Supabase Auth rate limits and leaked-password protection.
- Restrict Auth redirect URLs to https://pakbazaarstore.com only.
- Never expose a Supabase service_role key in frontend code; only the publishable/anon key belongs in app.js.
- Escape customer-supplied fields in any admin/order dashboard (stored-XSS risk from name/address fields).
- Back up the database and review orders for fake/COD-refusal patterns.
