# The Rajmahal Grand Hotels

A luxury hotel discovery and reservation web application built around a royal Indian heritage theme. The project includes guest-facing hotel pages, account and booking experiences, an administration area, and server-side API routes backed by Supabase.

## Project At A Glance

- **Framework:** Next.js 14.2 App Router, React 18, JavaScript/JSX
- **Styling:** Tailwind CSS 3, PostCSS, project-specific global styles
- **Database and authentication:** Supabase (`@supabase/supabase-js` and Next.js auth helpers)
- **Payments:** Stripe server SDK and Stripe.js; payment intent and webhook API routes are present
- **Email:** Resend integration and React Email components/templates
- **UI and state:** Radix UI primitives, Lucide icons, Zustand stores, Embla carousel
- **Charts and validation:** Recharts and Zod are dependencies
- **Image processing:** Sharp is available for scripts/build tooling

## Implemented Areas

### Guest website

- Homepage with hotel introduction, featured rooms, amenities, reviews, offers, and location sections.
- Room listing and room detail pages, including room information, photos, amenities, and filtering controls.
- Four-step booking experience for room/dates, guest details, add-ons, and review/confirmation.
- Event and family pages with dedicated booking pages.
- Hotel information pages for amenities, offers, gallery, couples, contact, cancellation policy, privacy, and terms.
- Individual venue pages for Darbaar, Sukoon Mahal, Akaash Terrace, Shakti Center, Amrit Kund, and Divan-e-Aam.
- Login, registration, and forgot-password screens.

### Guest account

- Dashboard home, booking list and booking detail, profile, and loyalty pages.
- Middleware redirects unauthenticated visitors away from `/dashboard` to `/login`.

### Administration

- Admin overview, bookings, rooms, guests, revenue, reviews, and settings screens.
- Middleware checks the authenticated user's `profiles.role` before allowing `/admin` routes. Non-admin users are redirected to `/dashboard`.
- Admin OTP send/verify endpoints are included.

### Server-backed functionality

- Supabase-backed room listing and room detail/availability endpoints.
- Booking creation, lookup, update, and cancellation endpoints.
- Registration/login endpoints and profile management endpoint.
- Admin guest, statistics, and revenue endpoints.
- Review submission and listing; contact form submissions are saved to Supabase.
- Stripe payment-intent creation and webhook handling for successful, failed, and refunded payments.
- Resend email endpoint and email templates for welcome, booking confirmation/cancellation, check-in reminder, and review request.

## Routes

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Hotel homepage |
| `/rooms` and `/rooms/[id]` | Room catalogue and room details |
| `/booking` and `/booking/success` | Booking form and success view |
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
| `/admin/bookings`, `/admin/rooms`, `/admin/guests` | Admin operations |
| `/admin/revenue`, `/admin/reviews`, `/admin/settings` | Admin reporting and settings |

### API endpoints

| Endpoint | Methods / responsibility |
| --- | --- |
| `/api/auth/login` | `POST` sign in |
| `/api/auth/register` | `POST` create guest account/profile |
| `/api/auth/admin-otp/send` | `POST` send admin OTP |
| `/api/auth/admin-otp/verify` | `POST` verify admin OTP |
| `/api/rooms` | `GET` room list with type, price, and date filters |
| `/api/rooms/[id]` | Room detail and management operations |
| `/api/rooms/[id]/availability` | `GET` availability for a date range |
| `/api/bookings` | `GET` booking list; `POST` create booking |
| `/api/bookings/[id]` | `GET`, `PATCH`, and `DELETE` a booking |
| `/api/payments/create-intent` | `POST` create a Stripe PaymentIntent |
| `/api/webhooks/stripe` | `POST` process Stripe payment/refund webhooks |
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
components/
	home/         Homepage sections
	layout/       Navigation, footer, and dashboard layout
	rooms/        Room cards, filters, gallery, and amenities
	ui/           Shared UI primitives and animation components
emails/         React Email templates
hooks/          Auth, room, booking, availability, realtime, and admin hooks
lib/            Supabase, Stripe, Resend, validation, formatting, and helpers
stores/         Zustand auth, booking, filter, and notification stores
supabase/
	migrations/   Database schema and follow-up migrations
	seed.sql      Example room and offer records
scripts/        Room seeding and favicon utility scripts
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

Row Level Security policies are defined in the migrations. Apply the migration SQL to the Supabase project before using the database-backed pages and APIs. The seed file contains sample room and offer data; review its validity dates and image paths before using it as production content.

## Run Locally

### Requirements

- Node.js compatible with the installed Next.js version
- npm
- A Supabase project for database-backed functionality

### Install and start

```bash
npm ci
cp .env.example .env.local
# Fill in the required values in .env.local
npm run dev
```

Open `http://localhost:3000`.

### Environment variables

Set these in `.env.local` as required by the features you intend to run:

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Application URL, including OTP links |
| `NEXT_PUBLIC_SITE_NAME` | Site display/configuration |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser and middleware Supabase access |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase admin operations; secret, never expose to browser |
| `STRIPE_SECRET_KEY` | Server-side Stripe requests |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe.js client setup |
| `STRIPE_WEBHOOK_SECRET` | Verify Stripe webhook signatures |
| `RESEND_API_KEY` | Resend email delivery |
| `EMAIL_FROM` | Configured sender identity (some code currently uses a fixed sender) |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Google Maps embeds/integration where used |
| `ADMIN_EMAIL` | Admin-related configuration (some admin OTP/login code uses a fixed email) |

Do not commit `.env.local` or place service-role, payment, or email credentials in client-side code. Keep `.env.example` limited to placeholders.

## Useful Commands

```bash
npm run dev      # Start the development server
npm run lint     # Run Next.js ESLint checks
npm run build    # Create a production build
npm run start    # Serve the production build
```

## Current Implementation Notes

- The booking UI currently submits directly to `/api/bookings`. Although Stripe PaymentIntent and webhook endpoints exist, the current booking page does not call `/api/payments/create-intent` as part of that flow.
- The booking creation handler currently sets a new booking to `confirmed` and `payment_status: "paid"` immediately. It does not persist the PaymentIntent ID from the request. Connect and verify payment confirmation before treating this as a production payment flow.
- Several API handlers use the Supabase service-role client. Middleware protects the dashboard/admin page routes, but each API endpoint must also enforce the caller's identity and permissions before production use. Never rely on page middleware as API authorization.
- Supabase, Stripe, Resend, and Maps behavior depends on valid environment credentials and deployed provider configuration. Empty or placeholder values are suitable only for local scaffolding, not live operations.
- This README records the current repository implementation. It does not certify external integrations, credentials, database policies, or deployment configuration.

## Production Checklist

1. Configure and apply the Supabase migrations; verify RLS policies and seed only intended data.
2. Add server-side authorization and input validation to every API route that accesses privileged data.
3. Complete and test the payment-intent, webhook, and booking state lifecycle before accepting real payments.
4. Configure Resend sender-domain verification and Stripe webhook delivery for the deployed URL.
5. Review sample offers, rates, contact details, image assets, and policy copy before launch.
6. Run `npm run lint` and `npm run build`, then exercise guest and admin workflows in a staging environment.
