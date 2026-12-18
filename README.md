<h1 align="center">The Rajmahal Grand Hotels</h1>

<div align="center">

**A luxury hotel guest booking experience, guest dashboard with loyalty rewards, admin area for bookings, rooms, guests and revenue.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=111)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%7C%20RLS-3ecf8e?logo=supabase&logoColor=white)](https://supabase.com/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-0C2451?logo=razorpay&logoColor=white)](https://razorpay.com/)

[Live demo](https://therajmahalgrand.com) · [Report a bug](https://github.com/thepuneeth-s/therajmahal/issues/new) · [Get started](#run-locally)

</div>

> The live-demo URL is the project's intended public host, but it did not resolve during verification. Configure its DNS and deployment before relying on the link.

## Screenshots

| Guest website | Admin dashboard |
| --- | --- |
| ![The Rajmahal Grand home page](docs/screenshots/home.png) | ![The Rajmahal Grand admin dashboard](docs/screenshots/admin.png) |

The admin screenshot uses illustrative sample metrics, not live guest or booking data.

## Tech Stack

| Area | Technology |
| --- | --- |
| Web framework | Next.js 16.5.1 App Router |
| UI | React 19, JavaScript/JSX |
| Styling | Tailwind CSS 3, PostCSS |
| Database | Supabase PostgreSQL with Row Level Security |
| Identity and sessions | Supabase Auth; optional NextAuth-issued sessions |
| Payments | Razorpay Checkout, signature verification, and signed webhooks |
| Email | Resend and React Email |
| SMS | Optional Twilio booking notifications |
| UI primitives and state | Radix UI, Lucide, Zustand, Embla |
| Charts and validation | Recharts, Zod |
| Image processing | Sharp |

## Features

### Guest website

- Homepage with hotel introduction, featured rooms, amenities, reviews, offers, and location sections.
- Room listing and detail pages with room information, photos, amenities, and filters.
- Four-step booking experience for room/dates, guest details, add-ons, and confirmation.
- Event, family, and couples pages and dedicated booking pages where available.
- Hotel information pages for amenities, offers, gallery, venues, contact, cancellation policy, privacy, and terms.

### Guest dashboard

- Booking list and details, profile management, and loyalty rewards.
- Protected dashboard routes redirect unauthenticated visitors to sign-in.

### Admin

- Admin overview, bookings, rooms, guests, revenue, reviews, and settings.
- Room inventory tools to edit room rates and details, add individual or bulk physical rooms, upload photos, update operational status, and archive or restore rooms without deleting booking history.
- Offer and package tools to add, edit, feature, archive, and restore guest-facing packages; expired offers are identified separately and remain hidden from guests.
- Revenue analytics and occupancy tracking, plus room status overview.
- Admin role is checked on protected routes and server APIs. An email OTP step protects admin sign-in.

### Payments and email

- Server-priced booking creation validates dates and reserves stays as pending; a database constraint prevents overlapping active stays.
- Razorpay Checkout handles payment entry. Server-verified payment signatures and signed webhooks confirm captured payments, track failed payments, and process full or partial refunds.
- Optional Twilio booking SMS is sent only with guest opt-in.
- React Email templates available in `emails/`: [welcome](emails/WelcomeEmail.jsx), [booking confirmation](emails/BookingConfirmation.jsx), [cancellation](emails/BookingCancellation.jsx), [check-in reminder](emails/CheckInReminder.jsx), and [review request](emails/ReviewRequest.jsx). The current automatic post-payment email flow sends the booking confirmation template; the other templates are available to wire into the appropriate lifecycle events.

`/api/auth/login` is not a route in this project: sign-in uses Supabase Auth directly or the NextAuth handler, depending on deployment configuration.

## Routes

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Hotel homepage |
| `/rooms` and `/rooms/[id]` | Room catalogue and room details |
| `/booking`, `/booking/continue`, and `/booking/success` | Booking, payment retry, and verified payment result |
| `/offers`, `/amenities`, `/gallery`, `/about`, `/contact` | Hotel discovery pages |
| `/events` and `/events/book` | Events information and booking |
| `/family` and `/family/book` | Family experience and booking |
| `/couples` | Couples experience |
| `/spaces/[venue]` | Individual hotel venue pages |
| `/cancellation`, `/privacy`, `/terms` | Guest policies |
| `/login`, `/register`, `/forgot-password` | Authentication screens |
| `/dashboard` | Guest dashboard (authentication required) |
| `/dashboard/bookings`, `/dashboard/bookings/[id]` | Guest bookings |
| `/dashboard/profile`, `/dashboard/loyalty` | Guest profile and loyalty |
| `/admin` | Admin overview (admin role required) |
| `/admin/bookings`, `/admin/rooms`, `/admin/offers`, `/admin/guests` | Admin operations, including room inventory and offer management |
| `/admin/revenue`, `/admin/reviews`, `/admin/settings` | Admin reporting and settings |

### API endpoints

| Endpoint | Methods / responsibility |
| --- | --- |
| `/api/auth/[...nextauth]` | NextAuth sign-in/session endpoints when that provider is selected |
| `/api/auth/register` | `POST` create guest account/profile |
| `/api/auth/admin-otp/send` | `POST` send admin OTP |
| `/api/auth/admin-otp/verify` | `POST` verify admin OTP |
| `/api/auth/admin-otp/session` | `DELETE` clear the verified admin session |
| `/api/rooms` | Public `GET` room list with type, price, and date filters; `all=true` requires admin |
| `/api/rooms/[id]` | Public room detail; management operations require admin |
| `/api/rooms/[id]/availability` | `GET` availability for a date range |
| `/api/offers` | Public `GET` active packages and offers |
| `/api/admin/offers` and `/api/admin/offers/[slug]` | Admin-only offer/package management |
| `/api/admin/rooms/upload` | Admin-only room photo uploads to Supabase Storage |
| `/api/bookings` | `GET` booking list; `POST` create booking |
| `/api/bookings/[id]` | `GET`, `PATCH`, and `DELETE` a booking |
| `/api/payments/create-order` | `POST` create or resume a server-priced Razorpay order |
| `/api/payments/verify` | `POST` verify Checkout signatures and captured payments; `GET` check booking payment status |
| `/api/webhooks/razorpay` | `POST` verify Razorpay webhook signatures and process captured, failed, and refunded payments |
| `/api/profile` | Profile operations |
| `/api/contact` | `POST` save a contact message |
| `/api/reviews` | `GET` reviews; `POST` submit a review |
| `/api/reviews/[id]` | Review operations |
| `/api/email/send` | `POST` send a templated email with Resend |
| `/api/admin/guests` | Admin guest data |
| `/api/admin/stats` | Admin dashboard statistics |
| `/api/admin/revenue` | Admin revenue data |

## Code Layout

```text
app/
	(auth)/       Login, registration, and password recovery
	(main)/       Public website and guest booking routes
	admin/        Admin dashboard pages
	api/          Next.js Route Handlers
	dashboard/    Guest account pages
proxy.js        Authentication and route access checks
components/
	home/         Homepage sections
	layout/       Navigation, footer, and dashboard layout
	rooms/        Room cards, filters, gallery, and amenities
	ui/           Shared UI primitives and animation components
emails/         React Email templates
hooks/          Auth, room, booking, availability, realtime, and admin hooks
lib/            Supabase, Razorpay, Resend, validation, formatting, and helpers
stores/         Zustand auth, booking, filter, and notification stores
supabase/
	migrations/   Database schema and follow-up migrations
scripts/        Inventory/package sync and favicon utility scripts
public/         Static images, icons, and web manifest
```

## Data Model

The Supabase migrations define the main entities below:

- `profiles`: guest/admin profile, role, preferences, and loyalty totals.
- `rooms`: room descriptions, rates, capacity, features, images, and status.
- `bookings`: guest and room references, dates, totals, status, and payment identifiers.
- `reviews`: rating, guest/room/booking references, moderation status, and response fields.
- `offers`: discount configuration, validity dates, eligible room types, and inclusions.
- `loyalty_transactions`: earned, redeemed, adjusted, and other point movements.
- `contact_messages` and `newsletter_subscribers`: guest inquiries and subscription records.
- `admin_otp`: short-lived admin verification codes.

The schema has eight core tables plus `admin_otp` (nine tables total). Row Level Security is enabled and policies are defined in the Supabase migrations. Server routes using the service-role key also perform their own authorization checks because service-role database requests bypass RLS.

Migration `004_booking_payments_and_sms.sql` adds booking consent/payment notification fields and a GiST exclusion constraint that prevents overlapping active stays. Migration `005_razorpay_payments.sql` adds Razorpay order/payment IDs. Review and resolve any existing overlapping reservations before applying migration 004. Apply the migration sequence in the setup instructions before using the database-backed pages and APIs.

## Run Locally

### Requirements

- Node.js compatible with the installed Next.js version
- npm
- A Supabase project for database-backed functionality

### Install and start

```bash
git clone https://github.com/thepuneeth-s/therajmahal.git
cd therajmahal
npm ci
cp .env.example .env.local
# Fill in the required values in .env.local
npm run dev
```

Open `http://localhost:3000`.

### Set up Supabase

1. Create a Supabase project and configure its URL, anon key, and service-role key in `.env.local`.
2. In the Supabase SQL Editor, apply these migrations once, in this order: `001_schema.sql`, `002_admin_otp.sql`, `003_fix_rls_recursion.sql`, `004_booking_payments_and_sms.sql`, `005_razorpay_payments.sql`, `006_offer_packages.sql`, and `007_room_inventory_management.sql`. Migration `004` adds a constraint that rejects overlapping active stays; inspect existing reservations before applying it to any database that already contains bookings.
3. Do not run sample seed data for production. Use the room inventory sync and offer sync below to load the configured 253 physical rooms and 18 packages.
4. Configure the Razorpay, Resend, and optional Twilio settings below for the integrations you plan to use.

### Environment variables

Set these in `.env.local` as required by the features you intend to run:

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Application URL, including OTP links |
| `NEXT_PUBLIC_SITE_NAME` | Site display/configuration |
| `NEXT_PUBLIC_AUTH_PROVIDER` | `supabase` (default) or `nextauth`, selected per deployment |
| `NEXTAUTH_SECRET` | Required only when NextAuth is selected; use a long random secret |
| `NEXTAUTH_URL` | Canonical URL required only when NextAuth is selected |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL; required by browser auth |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser and middleware Supabase access |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Server-side aliases accepted for public room reads |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase admin operations; secret, never expose to browser. `SUPABASE_SECRET_KEY` is also accepted as an alias. |
| `RAZORPAY_KEY_ID` | Razorpay public key ID used to create orders and initialize Checkout |
| `RAZORPAY_KEY_SECRET` | Server-side Razorpay API and Checkout signature verification; keep secret |
| `RAZORPAY_WEBHOOK_SECRET` | Optional for checkout testing; required to accept signed Razorpay webhook events. Keep secret |
| `RESEND_API_KEY` | Resend email delivery |
| `EMAIL_FROM` | Verified sender identity for Resend |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Google Maps embeds/integration where used |
| `ADMIN_EMAIL` | Email address allowed to request admin OTP |
| `ADMIN_OTP_SECRET` | Secret used to hash admin OTPs at rest |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER` | Optional Twilio delivery; set all three to enable opt-in booking SMS |

Do not commit `.env.local` or place service-role, payment, or email credentials in client-side code. Keep `.env.example` limited to placeholders.

Email credentials are read when an email is sent, not during the build. Missing `RESEND_API_KEY` therefore does not block deployment, but email and admin OTP delivery return an unavailable response until it is configured. The admin OTP sender defaults to Resend's `onboarding@resend.dev`; Resend restricts that sender to the account owner's address until you verify a domain you control.

## Useful Commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run start    # Serve the production build
```

### Room inventory sync

After all migrations are applied, preview the configured physical-room counts. Confirm the selected Supabase project before applying the sync:

```bash
npm run sync:room-inventory
npm run sync:room-inventory -- --apply
```

It uses `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (or their server-side aliases), preserves matching room IDs and statuses, and upserts uniquely-slugged room records. It does not delete rooms or bookings.

### Offers and packages

The Offers page reads non-archived, non-expired records from `/api/offers`; the shared package data in `lib/offers.js` is the source for database synchronization. After applying migration 006, preview and apply the package sync:

```bash
npm run sync:offers
npm run sync:offers -- --apply
```

The sync preserves offer IDs, upserts by slug, and does not delete database records. Expired packages are saved as inactive and reported separately; they are not shown to guests.

Room managers use `supabase/migrations/007_room_inventory_management.sql` to enable archive/restore and the public room-photo bucket. Room deletion from the admin UI archives the record rather than deleting booking-linked inventory. Apply migration 007 before using the room archive/restore or photo-upload features.

## Authentication and provider behavior

Supabase Auth remains the identity/password store in both modes. `NEXT_PUBLIC_AUTH_PROVIDER=supabase` uses Supabase sessions in the browser; `nextauth` issues NextAuth JWT sessions after validating credentials against Supabase Auth. Select one mode consistently across the deployment and configure `NEXTAUTH_SECRET`/`NEXTAUTH_URL` only for NextAuth. With the default Supabase provider, those two NextAuth variables are not required. This is not automatic failover: both modes still require the Supabase identity service and database.

The booking UI opens Razorpay Checkout; it does not collect or store payment details. Booking prices are recalculated server-side, orders are created in INR from the stored booking total, and payments are verified using the Razorpay payment signature and payment API before confirmation. This checkout verification uses `RAZORPAY_KEY_SECRET`; it does not require `RAZORPAY_WEBHOOK_SECRET`. Signed webhook delivery is a separate backup path and requires the webhook secret configured in the Razorpay dashboard. Without it, `/api/webhooks/razorpay` safely rejects webhook requests, while a successful Checkout can still be verified through `/api/payments/verify`. The database constraint blocks overlapping active stays. Payment confirmation emails and SMS are attempted after payment; SMS requires explicit guest opt-in and complete Twilio configuration.

Room browsing and room details are public and do not require a guest login. The room APIs use Supabase's publishable/anon key and the `"Anyone can view rooms"` RLS policy; apply the full migration sequence above and run the room inventory sync before expecting room pages to show inventory.

API handlers that expose guest, admin, profile, booking, or moderation data enforce authorization server-side. This repository still requires deployment-specific setup and staging verification; code changes cannot validate real provider credentials, webhook delivery, email deliverability, or database migration success.

## Production Checklist

1. Configure and apply all Supabase migrations, including `006_offer_packages.sql`; verify Row Level Security is enabled and policies match the intended guest/admin access. Resolve overlapping existing bookings before migration 004.
2. Select one authentication mode and configure the required Supabase and (if selected) NextAuth environment values. Verify that admin sign-in requires OTP.
3. Configure Razorpay Test Mode keys and a signed webhook at `https://YOUR_DOMAIN/api/webhooks/razorpay`. Subscribe to `payment.captured`, `payment.failed`, and `refund.processed`; enable automatic payment capture in the Razorpay dashboard. Test successful, failed, and refunded payments before switching to Live Mode keys. Remove unused `STRIPE_*` variables from the deployment environment; the app no longer uses Stripe.
4. Configure a verified Resend sender. For SMS, set all Twilio values and test only with explicit guest consent.
5. Review sample offers, rates, contact details, image assets, and policy copy before launch.
6. Run `npm run lint` and `npm run build`, then exercise guest and admin workflows in a staging environment.

---

<div align="center">

Built by [Puneeth S](https://github.com/thepuneeth-s) · [GitHub](https://github.com/thepuneeth-s) · [LinkedIn search](https://www.linkedin.com/search/results/people/?keywords=Puneeth%20S%20thepuneeth-s)

</div>
