<div align="center">
  <img src="public/rajmahal-logo.png" alt="The Rajmahal Grand emblem" width="96" />
  <h1>The Rajmahal Grand</h1>
  <p><strong>A royal hotel booking and guest experience platform.</strong></p>
  <p>
    <a href="https://therajmahalgrand.vercel.app">Live preview</a> ·
    <a href="https://therajmahalgrand.vercel.app/demo">Interactive demo</a> ·
    <a href="https://github.com/thepuneeth-s/therajmahal">GitHub repository</a> ·
    <a href="https://github.com/thepuneeth-s/therajmahal/issues">Report an issue</a>
  </p>

  <p>
    <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?logo=react" />
    <img alt="Supabase" src="https://img.shields.io/badge/Database-Supabase-3ecf8e?logo=supabase&logoColor=white" />
    <img alt="Razorpay" src="https://img.shields.io/badge/Payments-Razorpay-0C2451?logo=razorpay&logoColor=white" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Styles-Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" />
  </p>
</div>

## 🏰 The Experience

Discover a complete hotel journey: guests explore rooms and experiences, reserve a stay, manage their account, and earn or redeem loyalty points. Hotel staff manage the operation through a role-protected dashboard.

| 🏨 Discover | 🛏️ Reserve | 👤 Manage | ⚙️ Operate |
| --- | --- | --- | --- |
| Rooms, venues, offers, and experiences | Availability, guest details, add-ons, and secure checkout | Bookings, profile, activity, and royal rewards | Inventory, offers, guests, revenue, and reviews |

## ✨ Features

| Area | Highlights |
| --- | --- |
| **🏨 Explore** | Responsive hotel pages, room catalogue and details, amenities, offers, venues, events, and galleries. |
| **🛏️ Book** | Availability-aware, four-step booking flow with guest details, optional add-ons, and server-calculated pricing. |
| **💳 Pay** | Razorpay Checkout with server-side signature verification and webhook support. |
| **👤 Guest account** | Registration and sign-in, booking details, profile settings, loyalty activity, and redeemable rewards. |
| **⚙️ Admin** | Bookings, rooms and physical inventory, guests, offers, revenue, reviews, and settings. Admin access includes email OTP verification. |
| **✉️ Guest updates** | Resend email templates and optional Twilio SMS sent only when the guest opts in. |

## 🧰 Technology

- **Web:** Next.js App Router, React, JavaScript, and Tailwind CSS
- **Data and identity:** Supabase PostgreSQL, Row Level Security, and Supabase Auth; optional NextAuth-issued sessions
- **Payments and messaging:** Razorpay, Resend, React Email, and optional Twilio
- **UI and state:** Radix UI, Lucide icons, Zustand, Embla, Recharts, and Zod

## 🚀 Run Locally

### Requirements

- Node.js and npm compatible with the installed Next.js version
- A Supabase project for database-backed features
- Razorpay test credentials to exercise checkout

### Start the app

```bash
git clone https://github.com/thepuneeth-s/therajmahal.git
cd therajmahal
npm ci
cp .env.example .env.local
```

Add the required values to `.env.local`, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Configure Supabase

Apply the SQL files in `supabase/migrations/` in order:

```text
001_schema.sql
002_admin_otp.sql
003_fix_rls_recursion.sql
004_booking_payments_and_sms.sql
005_razorpay_payments.sql
006_offer_packages.sql
007_room_inventory_management.sql
008_loyalty_reward_redemptions.sql
```

Migration `004` adds a constraint against overlapping active stays. Review existing reservations before applying it to a database that already contains bookings. Migration `008` enables atomic loyalty-point redemption and should be applied before using that feature.

### Environment

Start with `.env.example`. The core configuration is:

| Variables | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser and middleware Supabase access |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side admin/database operations; keep private |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Checkout and payment verification; use test keys during development |
| `NEXT_PUBLIC_AUTH_PROVIDER` | `supabase` by default, or `nextauth` when configured |
| `NEXTAUTH_SECRET`, `NEXTAUTH_URL` | Required only when using the NextAuth session mode |
| `RESEND_API_KEY`, `EMAIL_FROM` | Optional email sending and admin OTP delivery |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER` | Optional SMS; all three are required |

Never commit `.env.local` or expose service-role, payment, or email credentials to client code. See `.env.example` for the full variable list.

## 🗂️ Project Structure

```text
app/                 Public pages, guest dashboard, admin, and API routes
components/          Shared site, dashboard, room, and UI components
emails/              React Email templates
hooks/               Auth, booking, room, availability, and admin hooks
lib/                 Supabase, Razorpay, validation, formatting, and helpers
stores/              Auth, booking, filter, and notification state
supabase/migrations/ Database schema and ordered migrations
scripts/             Room inventory and offer synchronization
public/              Hotel imagery, branding, and static assets
```

## 🛠️ Useful Commands

```bash
npm run dev                 # Start the local development server
npm run lint                # Run ESLint
npm run build               # Create a production build
npm run start               # Serve the production build
npm run sync:room-inventory # Preview configured room inventory sync
npm run sync:offers         # Preview configured offer sync
npm run seed:demo            # Preview sample dashboard data (dry run)
```

The inventory and offer sync scripts support `--apply` after reviewing the preview and confirming the selected Supabase project. They upsert records and do not delete bookings.

### Demo dashboard data

`npm run seed:demo` previews an idempotent sample dataset: 12 clearly labeled demo guest accounts, paid bookings spread across the latest five days, in-house and completed stays, pending/failed payments, loyalty history, reviews, sample offers, enquiries, and newsletter subscriptions. It never sends real email/SMS or processes payments. It uses reserved `example.com` guest addresses; set a unique `DEMO_GUEST_PASSWORD` to enable test logins.

To apply, use a **non-production Supabase project** with the migrations and room inventory already set up. Set `DEMO_DATA_ALLOW_APPLY=true`, set `DEMO_DATA_PROJECT_REF` to that project's exact ref, and set `DEMO_GUEST_PASSWORD` in `.env.local`, then run `npm run seed:demo -- --apply`. The script refuses production app hosts and is insert/upsert-only; it does not delete records.

## 🔐 Before Deployment

- Apply and verify all Supabase migrations and Row Level Security policies.
- Choose one auth mode and configure its required environment variables.
- Test successful and failed payments with Razorpay **Test Mode** credentials before switching to live keys.
- Configure a signed webhook at `/api/webhooks/razorpay` and verify payment handling in staging.
- Set a verified Resend sender; configure all Twilio values only if SMS is required.
- Review hotel contact details, rates, offers, images, and policy copy before launch.

## 👤 Author

[thepuneeth-s](https://github.com/thepuneeth-s)