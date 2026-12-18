# VAISHTRO Store — Development foundation

This repository is a staged implementation of the VAISHTRO e-commerce platform.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- PostgreSQL + Prisma
- Auth.js credentials sign-in
- Razorpay webhook signature verification foundation
- Cloudinary integration points (credentials required)
- Vercel deployment target

## Included now
- Responsive premium storefront shell and homepage
- Collection navigation and custom-order information page
- Prisma relational schema
- Seed script for main categories/subcategories and optional owner account
- Customer registration API
- Credentials login foundation
- Admin route protection and database-backed overview metrics
- Product list in admin
- Razorpay webhook signature validation foundation
- INR and advance-payment calculation helpers

## Critical status

This is **not yet a production-ready store and must not accept real orders or payments yet**. The following remain to be implemented and verified:
- Full product/category create-edit-delete UI and APIs
- Customer account profile, addresses, password reset and verification
- Cart persistence, stock reservation and checkout/order creation
- Razorpay order creation, checkout integration, payment reconciliation and refunds
- Full custom upload pipeline, quotations, advance/balance payment links and production workflow
- COD rules and COD order workflow
- Full admin CRUD, CMS persistence, role/permission matrix and audit UI
- Email/SMS/WhatsApp delivery integrations
- Shipping integration and real tracking
- Tax/coupon/review workflows
- Automated unit, integration, security and end-to-end tests

The webhook endpoint is a starting point only. Before launch, reconcile every gateway event idempotently, verify payment amount/currency/order mapping and test retries, duplicate events, partial captures, refunds and out-of-order events. Do not rely on a redirect to mark a payment successful.

## Setup
1. Create a Supabase project and copy its PostgreSQL connection string.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`.
4. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the first owner account (use a unique strong password).
5. Install Node.js 22+, then run `npm install`.
6. Run `npm run db:generate`.
7. Run `npm run db:migrate`.
8. Run `npm run db:seed`.
9. Run `npm run dev`.

## Environment variables
See `.env.example`. Never commit `.env.local` or share Razorpay secrets in chat. Set secrets in Vercel project settings for production.

## Admin
After seeding with `ADMIN_EMAIL` and `ADMIN_PASSWORD`, sign in at `/account/login`. The admin dashboard is at `/admin`. Access is enforced server-side based on the database role.

## Payments and custom-order rule
Money is stored as integer paise. The advance calculation helper validates a percentage from 1–99. Before launch, order creation must calculate the advance on the server using the current database setting and reject COD for every custom order. The remaining balance must be paid before dispatch. Keep the percentage configurable in database-backed settings, not from client-submitted data.

## Branding and media
The official logo and real product photography have not yet been provided. Text wordmark and remote editorial images are temporary. Replace them with the official logo and business-owned or properly licensed product photography before launch.
