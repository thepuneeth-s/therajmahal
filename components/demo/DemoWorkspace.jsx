"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Crown,
  Gift,
  Hotel,
  Mail,
  MapPin,
  MessageSquareText,
  Search,
  ShieldCheck,
  Star,
  Users,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  DEMO_BOOKINGS,
  DEMO_GUEST_PROFILE,
  DEMO_GUEST_REWARDS,
  DEMO_GUESTS,
  DEMO_OFFERS,
  DEMO_REVENUE,
  DEMO_REVIEWS,
  DEMO_ROOMS,
  DEMO_STATS,
} from "@/lib/demo-showcase-data";

const HOTEL_TABS = [
  { id: "overview", label: "Overview", icon: Building2 },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "guests", label: "Guests", icon: Users },
  { id: "rooms", label: "Rooms", icon: BedDouble },
  { id: "revenue", label: "Revenue", icon: WalletCards },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "offers", label: "Offers", icon: Gift },
];

const GUEST_TABS = [
  { id: "overview", label: "Overview", icon: Building2 },
  { id: "bookings", label: "My bookings", icon: CalendarDays },
  { id: "rewards", label: "Royal rewards", icon: Gift },
  { id: "profile", label: "Profile", icon: Users },
];

const DEMO_MY_BOOKINGS = [
  { ref: "DEMO-RMG-2601", room: "Zenana Retreat", checkIn: "22 Dec 2026", checkOut: "25 Dec 2026", guests: 2, amount: 108560, status: "Confirmed" },
  { ref: "DEMO-RMG-1482", room: "Royal Heritage Room", checkIn: "04 Nov 2026", checkOut: "06 Nov 2026", guests: 2, amount: 106200, status: "Checked out" },
  { ref: "DEMO-RMG-0871", room: "Courtyard Room", checkIn: "19 Mar 2026", checkOut: "21 Mar 2026", guests: 1, amount: 42480, status: "Checked out" },
];

const statusStyles = {
  Confirmed: "border-green-200 bg-green-50 text-green-700",
  "Checked in": "border-blue-200 bg-blue-50 text-blue-700",
  "Checked out": "border-marble-200 bg-marble-100 text-marble-600",
  Pending: "border-gold-200 bg-gold-50 text-gold-700",
  "Payment failed": "border-red-200 bg-red-50 text-red-700",
  Paid: "border-green-200 bg-green-50 text-green-700",
  Refunded: "border-orange-200 bg-orange-50 text-orange-700",
  Failed: "border-red-200 bg-red-50 text-red-700",
  Occupied: "border-blue-200 bg-blue-50 text-blue-700",
  Reserved: "border-gold-200 bg-gold-50 text-gold-700",
  Available: "border-green-200 bg-green-50 text-green-700",
  Maintenance: "border-orange-200 bg-orange-50 text-orange-700",
  Approved: "border-green-200 bg-green-50 text-green-700",
  Expired: "border-marble-200 bg-marble-100 text-marble-600",
};

function money(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function Status({ value }) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-heading ${statusStyles[value] || "border-marble-200 bg-marble-100 text-marble-600"}`}>
      {value}
    </span>
  );
}

function Metric({ icon: Icon, label, value, note, tone = "crimson" }) {
  const tones = {
    crimson: "bg-crimson-50 text-crimson-700",
    green: "bg-green-50 text-green-700",
    gold: "bg-gold-50 text-gold-700",
    blue: "bg-blue-50 text-blue-700",
  };
  return (
    <div className="min-w-0 border border-marble-200 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {note && <span className="text-right text-[11px] text-marble-500">{note}</span>}
      </div>
      <p className="mt-4 truncate font-display text-2xl text-midnight-950">{value}</p>
      <p className="mt-1 text-xs text-marble-500">{label}</p>
    </div>
  );
}

function SectionTitle({ title, detail, action }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="font-display text-xl text-midnight-950">{title}</h2>
        {detail && <p className="mt-1 text-sm text-marble-500">{detail}</p>}
      </div>
      {action}
    </div>
  );
}

function DataTable({ headers, children, empty = "No sample rows." }) {
  return (
    <div className="overflow-hidden border border-marble-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[690px] text-left">
          <thead className="bg-marble-50">
            <tr>{headers.map((header) => <th key={header} className="px-4 py-3 text-[10px] font-heading uppercase tracking-wider text-marble-500">{header}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-marble-100">{children || <tr><td className="px-4 py-8 text-center text-sm text-marble-500" colSpan={headers.length}>{empty}</td></tr>}</tbody>
        </table>
      </div>
    </div>
  );
}

function BookingRows({ bookings }) {
  return bookings.map((booking) => (
    <tr key={booking.ref} className="hover:bg-marble-50/80">
      <td className="px-4 py-3 font-heading text-xs text-crimson-700">{booking.ref}</td>
      <td className="px-4 py-3 text-sm text-midnight-800">{booking.guest}</td>
      <td className="px-4 py-3 text-sm text-midnight-700">{booking.room}</td>
      <td className="px-4 py-3 text-sm text-marble-600">{booking.checkIn}</td>
      <td className="px-4 py-3"><Status value={booking.status} /></td>
      <td className="px-4 py-3 text-right font-heading text-sm text-midnight-900">{money(booking.amount)}</td>
    </tr>
  ));
}

function RevenueBars() {
  const maxRevenue = Math.max(...DEMO_REVENUE.map((day) => day.revenue));
  return (
    <div className="grid h-56 grid-cols-5 items-end gap-3 border-b border-marble-200 px-2 pt-5 sm:gap-6">
      {DEMO_REVENUE.map((day) => (
        <div key={day.date} className="flex h-full flex-col items-center justify-end gap-2">
          <span className="text-center text-[10px] font-heading text-midnight-700 sm:text-xs">{money(day.revenue)}</span>
          <div className="flex w-full flex-1 items-end">
            <div className="w-full rounded-t-sm bg-gradient-to-t from-crimson-800 to-crimson-500" style={{ height: `${Math.max(14, day.revenue / maxRevenue * 100)}%` }} />
          </div>
          <span className="pb-2 text-xs text-marble-500">{day.date}</span>
        </div>
      ))}
    </div>
  );
}

function HotelOverview({ onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Metric icon={WalletCards} label="Revenue this month" value={money(DEMO_STATS.monthlyRevenue)} note="↑ 12.8% vs prior month" tone="green" />
        <Metric icon={CalendarDays} label="Bookings this month" value="42" note="24 sample records" tone="blue" />
        <Metric icon={BedDouble} label="Occupancy" value={`${DEMO_STATS.occupancy}%`} note="172 of 253 rooms" tone="gold" />
        <Metric icon={Star} label="Guest rating" value={`${DEMO_STATS.averageRating} / 5`} note="48 demo reviews" tone="crimson" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="border border-marble-200 bg-white p-4 sm:p-6">
          <SectionTitle title="Revenue · last five days" detail="Sample paid bookings, grouped by booking date." action={<span className="inline-flex items-center gap-1 text-xs text-green-700"><ArrowUpRight className="h-4 w-4" />12.8%</span>} />
          <RevenueBars />
          <div className="mt-4 flex justify-between text-xs text-marble-500"><span>15 sample paid stays</span><span>{money(DEMO_REVENUE.reduce((sum, day) => sum + day.revenue, 0))} total</span></div>
        </section>
        <section className="border border-marble-200 bg-white p-4 sm:p-6">
          <SectionTitle title="Room operations" detail="Live-style status preview using sample inventory." action={<button onClick={() => onNavigate("rooms")} className="inline-flex items-center gap-1 text-xs font-heading text-crimson-700 hover:underline">All rooms <ArrowRight className="h-3 w-3" /></button>} />
          <div className="space-y-4">
            {[
              { label: "Occupied", amount: 172, color: "bg-crimson-700" },
              { label: "Available", amount: 62, color: "bg-emerald-600" },
              { label: "Reserved", amount: 14, color: "bg-gold-500" },
              { label: "Maintenance", amount: 5, color: "bg-orange-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex justify-between text-xs"><span className="text-midnight-700">{item.label}</span><span className="font-heading text-midnight-900">{item.amount}</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-marble-100"><div className={`h-full ${item.color}`} style={{ width: `${item.amount / DEMO_STATS.totalRooms * 100}%` }} /></div>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate("rooms")} className="mt-5 text-xs font-heading text-crimson-700 hover:underline">Open room status</button>
        </section>
      </div>

      <section>
        <SectionTitle title="Recent reservations" detail="A sample of recent activity across the hotel." action={<button onClick={() => onNavigate("bookings")} className="inline-flex items-center gap-1 text-xs font-heading text-crimson-700 hover:underline">All bookings <ArrowRight className="h-3 w-3" /></button>} />
        <DataTable headers={["Reference", "Guest", "Room", "Check-in", "Status", "Total"]}>
          <BookingRows bookings={DEMO_BOOKINGS.slice(0, 5)} />
        </DataTable>
      </section>
    </div>
  );
}

function HotelBookings() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const statuses = ["All", "Confirmed", "Checked in", "Pending", "Payment failed"];
  const rows = useMemo(() => DEMO_BOOKINGS.filter((booking) => {
    const matchesText = `${booking.ref} ${booking.guest} ${booking.room}`.toLowerCase().includes(query.toLowerCase());
    return matchesText && (filter === "All" || booking.status === filter);
  }), [filter, query]);

  return (
    <section>
      <SectionTitle title="Reservations" detail={`${DEMO_STATS.totalBookings} sample reservations across all statuses.`} />
      <div className="mb-4 flex flex-col gap-3 border border-marble-200 bg-white p-3 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-marble-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search guest, room, or reference" className="w-full border border-marble-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-gold-500" />
        </label>
        <div className="flex gap-2 overflow-x-auto">
          {statuses.map((status) => <button key={status} onClick={() => setFilter(status)} className={`whitespace-nowrap border px-3 py-2 text-xs font-heading ${filter === status ? "border-crimson-700 bg-crimson-700 text-white" : "border-marble-200 text-marble-600 hover:border-crimson-300"}`}>{status}</button>)}
        </div>
      </div>
      <DataTable headers={["Reference", "Guest", "Room", "Check-in", "Check-out", "Status", "Payment", "Total"]} empty="No sample reservations match that search.">
        {rows.map((booking) => <tr key={booking.ref} className="hover:bg-marble-50/80"><td className="px-4 py-3 font-heading text-xs text-crimson-700">{booking.ref}</td><td className="px-4 py-3 text-sm">{booking.guest}</td><td className="px-4 py-3 text-sm">{booking.room}</td><td className="px-4 py-3 text-sm text-marble-600">{booking.checkIn}</td><td className="px-4 py-3 text-sm text-marble-600">{booking.checkOut}</td><td className="px-4 py-3"><Status value={booking.status} /></td><td className="px-4 py-3"><Status value={booking.payment} /></td><td className="px-4 py-3 text-right font-heading text-sm">{money(booking.amount)}</td></tr>)}
      </DataTable>
    </section>
  );
}

function HotelGuests() {
  return (
    <section>
      <SectionTitle title="Guest directory" detail="Twelve fictional profiles across seven cities and six countries." />
      <DataTable headers={["Guest", "Email", "Location", "Stays", "Loyalty tier", "Points"]}>
        {DEMO_GUESTS.map((guest) => <tr key={guest.email} className="hover:bg-marble-50/80"><td className="px-4 py-3 font-heading text-sm text-midnight-900">{guest.name}</td><td className="px-4 py-3 text-sm text-marble-600">{guest.email}</td><td className="px-4 py-3 text-sm text-marble-600">{guest.city}, {guest.country}</td><td className="px-4 py-3 text-sm">{guest.stays}</td><td className="px-4 py-3"><span className="inline-flex items-center gap-1 text-xs font-heading text-gold-700"><Crown className="h-3.5 w-3.5" />{guest.tier}</span></td><td className="px-4 py-3 text-right font-heading text-sm">{guest.points.toLocaleString("en-IN")}</td></tr>)}
      </DataTable>
    </section>
  );
}

function HotelRooms() {
  return (
    <section>
      <SectionTitle title="Room inventory" detail="Sample physical room status across the hotel." />
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4"><Metric icon={Hotel} label="Total rooms" value="253" tone="crimson" /><Metric icon={CheckCircle2} label="Available" value="62" tone="green" /><Metric icon={CalendarDays} label="Reserved" value="14" tone="gold" /><Metric icon={Clock3} label="Maintenance" value="5" tone="blue" /></div>
      <DataTable headers={["Room", "Room code", "Type", "Nightly rate", "Next check-in", "Status"]}>
        {DEMO_ROOMS.map((room) => <tr key={room.code} className="hover:bg-marble-50/80"><td className="px-4 py-3 font-heading text-sm">{room.name}</td><td className="px-4 py-3 font-mono text-xs text-marble-500">{room.code}</td><td className="px-4 py-3 text-sm text-marble-600">{room.type}</td><td className="px-4 py-3 text-sm">{money(room.rate)}</td><td className="px-4 py-3 text-sm text-marble-600">{room.nextCheckIn}</td><td className="px-4 py-3"><Status value={room.status} /></td></tr>)}
      </DataTable>
    </section>
  );
}

function HotelRevenue() {
  const total = DEMO_REVENUE.reduce((sum, day) => sum + day.revenue, 0);
  return (
    <section className="space-y-5">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4"><Metric icon={WalletCards} label="Revenue · last 5 days" value={money(total)} tone="green" /><Metric icon={CalendarDays} label="Paid stays" value="20" tone="blue" /><Metric icon={ArrowUpRight} label="Average daily revenue" value={money(total / DEMO_REVENUE.length)} note="Sample" tone="gold" /><Metric icon={ArrowDownRight} label="Refunds" value={money(42000)} note="2 sample refunds" tone="crimson" /></div>
      <section className="border border-marble-200 bg-white p-4 sm:p-6"><SectionTitle title="Daily revenue" detail="Only sample transactions are shown in this preview." /><RevenueBars /></section>
      <DataTable headers={["Date", "Paid bookings", "Gross revenue", "Refunds", "Net revenue"]}>{DEMO_REVENUE.map((day, index) => <tr key={day.date}><td className="px-4 py-3 text-sm">{day.date} 2026</td><td className="px-4 py-3 text-sm">{day.bookings}</td><td className="px-4 py-3 text-sm">{money(day.revenue + (index === 2 ? 42000 : 0))}</td><td className="px-4 py-3 text-sm text-marble-500">{index === 2 ? money(42000) : money(0)}</td><td className="px-4 py-3 text-right font-heading text-sm">{money(day.revenue)}</td></tr>)}</DataTable>
    </section>
  );
}

function HotelReviews() {
  return (
    <section>
      <SectionTitle title="Guest reviews" detail="Sample moderation queue and approved feedback. Average: 4.8 / 5." />
      <div className="space-y-3">{DEMO_REVIEWS.map((review) => <article key={`${review.guest}-${review.date}`} className="border border-marble-200 bg-white p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-heading text-sm text-midnight-950">{review.guest}</p><p className="mt-1 text-xs text-marble-500">{review.room} · {review.date} 2026</p></div><div className="flex items-center gap-3"><span className="inline-flex items-center gap-1 text-sm font-heading text-gold-700"><Star className="h-4 w-4 fill-current" />{review.rating}.0</span><Status value={review.status} /></div></div><p className="mt-4 max-w-3xl text-sm leading-relaxed text-midnight-700">{review.comment}</p></article>)}</div>
    </section>
  );
}

function HotelOffers() {
  return (
    <section>
      <SectionTitle title="Offers and packages" detail="Sample promotions, including one expired offer." />
      <div className="grid gap-3 md:grid-cols-2">{DEMO_OFFERS.map((offer) => <article key={offer.name} className="border border-marble-200 bg-white p-5"><div className="flex items-start justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-gold-700">{offer.category}</p><h3 className="mt-2 font-display text-lg text-midnight-950">{offer.name}</h3></div><Status value={offer.status} /></div><div className="mt-5 flex items-center justify-between border-t border-marble-100 pt-4"><span className="font-heading text-crimson-700">{offer.discount}</span><span className="text-xs text-marble-500">{offer.validity}</span></div></article>)}</div>
    </section>
  );
}

function GuestOverview({ onNavigate }) {
  const nextBooking = DEMO_MY_BOOKINGS[0];
  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden bg-midnight-950 p-5 text-white sm:p-7">
        <div className="absolute -right-8 -top-10 opacity-10"><Crown className="h-48 w-48 text-gold-300" /></div>
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-5">
          <div><p className="text-xs uppercase tracking-[0.2em] text-gold-300">Welcome back</p><h2 className="mt-2 font-display text-3xl">{DEMO_GUEST_PROFILE.name}</h2><p className="mt-2 flex items-center gap-2 text-sm text-marble-300"><MapPin className="h-4 w-4 text-gold-300" />{DEMO_GUEST_PROFILE.city}, {DEMO_GUEST_PROFILE.country}</p></div>
          <div className="min-w-40 border-l border-gold-400/30 pl-5"><p className="text-xs uppercase tracking-wider text-marble-300">Royal rewards</p><p className="mt-1 font-display text-3xl text-gold-300">{DEMO_GUEST_PROFILE.points.toLocaleString("en-IN")}</p><p className="text-xs text-marble-300">{DEMO_GUEST_PROFILE.tier} member</p></div>
        </div>
      </section>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4"><Metric icon={CalendarDays} label="Upcoming stay" value="22 Dec" note="3 nights" tone="crimson" /><Metric icon={BedDouble} label="Completed stays" value="4" tone="green" /><Metric icon={Gift} label="Rewards available" value="4" tone="gold" /><Metric icon={Star} label="Points balance" value="4,820" tone="blue" /></div>
      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <section className="border border-marble-200 bg-white p-4 sm:p-6"><SectionTitle title="Your next stay" detail="Reservation details in your guest account." action={<Status value="Confirmed" />} /><div className="flex flex-col gap-4 sm:flex-row"><Image src="/assets/grand2.avif" alt="Palace room prepared for a guest stay" width={300} height={180} className="h-40 w-full object-cover sm:w-48" /><div><h3 className="font-display text-xl text-midnight-950">{nextBooking.room}</h3><p className="mt-2 text-sm text-marble-600">{nextBooking.checkIn} — {nextBooking.checkOut}</p><p className="mt-1 text-sm text-marble-600">{nextBooking.guests} guests · Ref {nextBooking.ref}</p><p className="mt-3 font-heading text-crimson-700">{money(nextBooking.amount)}</p></div></div><button onClick={() => onNavigate("bookings")} className="mt-5 inline-flex items-center gap-1 text-sm font-heading text-crimson-700 hover:underline">View all stays <ArrowRight className="h-4 w-4" /></button></section>
        <section className="border border-marble-200 bg-white p-4 sm:p-6"><SectionTitle title="Your loyalty progress" detail="Every stay brings you closer to your next reward." /><div className="flex items-center justify-between"><span className="font-heading text-midnight-800">Gold tier</span><span className="text-xs text-marble-500">5,000 pts to Platinum</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-marble-100"><div className="h-full rounded-full bg-gold-500" style={{ width: "49%" }} /></div><div className="mt-5 space-y-3">{DEMO_GUEST_REWARDS.slice(0, 3).map((reward) => <div key={reward.name} className="flex items-center justify-between gap-3 border-t border-marble-100 pt-3"><div className="flex items-center gap-2"><Gift className="h-4 w-4 text-gold-600" /><span className="text-sm text-midnight-800">{reward.name}</span></div><span className="whitespace-nowrap text-xs text-marble-500">{reward.points} pts</span></div>)}</div></section>
      </div>
    </div>
  );
}

function GuestBookings() {
  return <section><SectionTitle title="My reservations" detail="Three example stays in this guest account." /><DataTable headers={["Reference", "Room", "Check-in", "Check-out", "Guests", "Status", "Total"]}>{DEMO_MY_BOOKINGS.map((booking) => <tr key={booking.ref}><td className="px-4 py-3 font-heading text-xs text-crimson-700">{booking.ref}</td><td className="px-4 py-3 text-sm">{booking.room}</td><td className="px-4 py-3 text-sm text-marble-600">{booking.checkIn}</td><td className="px-4 py-3 text-sm text-marble-600">{booking.checkOut}</td><td className="px-4 py-3 text-sm">{booking.guests}</td><td className="px-4 py-3"><Status value={booking.status} /></td><td className="px-4 py-3 text-right font-heading text-sm">{money(booking.amount)}</td></tr>)}</DataTable></section>;
}

function GuestRewards() {
  return <section><SectionTitle title="Royal rewards" detail={`Sample balance: ${DEMO_GUEST_PROFILE.points.toLocaleString("en-IN")} points · preview only`} /><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{DEMO_GUEST_REWARDS.map((reward) => <article key={reward.name} className="flex min-h-44 flex-col border border-marble-200 bg-white p-5"><Gift className="h-6 w-6 text-gold-600" /><h3 className="mt-4 font-heading text-midnight-950">{reward.name}</h3><p className="mt-1 text-sm text-marble-500">{reward.points.toLocaleString("en-IN")} points</p><span className="mt-auto pt-5 text-xs font-heading text-emerald-700">Available in sample account</span></article>)}</div><p className="mt-4 text-xs text-marble-500">Redemptions are disabled in this preview. Sign in to your live account to use real rewards.</p></section>;
}

function GuestProfile() {
  return <section><SectionTitle title="Guest profile" detail="Fictional account details for the walkthrough." /><div className="grid gap-4 sm:grid-cols-2">{[{ label: "Name", value: DEMO_GUEST_PROFILE.name, icon: Users }, { label: "Email", value: DEMO_GUEST_PROFILE.email, icon: Mail }, { label: "Phone", value: DEMO_GUEST_PROFILE.phone, icon: MessageSquareText }, { label: "Home city", value: `${DEMO_GUEST_PROFILE.city}, ${DEMO_GUEST_PROFILE.country}`, icon: MapPin }, { label: "Member since", value: DEMO_GUEST_PROFILE.memberSince, icon: CalendarDays }, { label: "Membership", value: `${DEMO_GUEST_PROFILE.tier} · ${DEMO_GUEST_PROFILE.points.toLocaleString("en-IN")} points`, icon: Crown }].map(({ label, value, icon: Icon }) => <div key={label} className="flex items-center gap-3 border border-marble-200 bg-white p-4"><Icon className="h-5 w-5 text-gold-600" /><div><p className="text-xs text-marble-500">{label}</p><p className="mt-1 font-heading text-sm text-midnight-900">{value}</p></div></div>)}</div></section>;
}

export default function DemoWorkspace() {
  const [mode, setMode] = useState("hotel");
  const [hotelTab, setHotelTab] = useState("overview");
  const [guestTab, setGuestTab] = useState("overview");
  const isHotel = mode === "hotel";
  const tabs = isHotel ? HOTEL_TABS : GUEST_TABS;
  const activeTab = isHotel ? hotelTab : guestTab;

  const chooseTab = (tab) => {
    if (isHotel) setHotelTab(tab);
    else setGuestTab(tab);
  };

  let content;
  if (isHotel) {
    if (hotelTab === "bookings") content = <HotelBookings />;
    else if (hotelTab === "guests") content = <HotelGuests />;
    else if (hotelTab === "rooms") content = <HotelRooms />;
    else if (hotelTab === "revenue") content = <HotelRevenue />;
    else if (hotelTab === "reviews") content = <HotelReviews />;
    else if (hotelTab === "offers") content = <HotelOffers />;
    else content = <HotelOverview onNavigate={chooseTab} />;
  } else if (guestTab === "bookings") content = <GuestBookings />;
  else if (guestTab === "rewards") content = <GuestRewards />;
  else if (guestTab === "profile") content = <GuestProfile />;
  else content = <GuestOverview onNavigate={chooseTab} />;

  return (
    <div className="min-h-screen bg-marble-50 pb-14">
      <section className="relative isolate overflow-hidden bg-midnight-950 text-white">
        <Image src="/assets/the-royal-grand.avif" alt="The Rajmahal Grand palace exterior" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover object-center opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight-950 via-midnight-950/85 to-crimson-950/65" />
        <div className="royal-container pt-32 pb-12 sm:pt-36 sm:pb-16">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-heading uppercase tracking-[0.18em] text-gold-200"><span className="inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-black/20 px-3 py-1.5"><ShieldCheck className="h-3.5 w-3.5" />Sample data · isolated preview</span><span className="text-marble-300">No real bookings, guests, or payments</span></div>
          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.2fr_auto]">
            <div className="max-w-3xl"><p className="whitespace-nowrap font-script text-sm text-gold-300 sm:text-lg">✦ Where Every Guest Is Maharaja ✦</p><h1 className="mt-2 font-display text-4xl leading-tight text-white sm:text-5xl">The Rajmahal Grand</h1><p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-marble-200 sm:text-lg">Explore the complete hotel experience: guest stays and loyalty on one side, rooms, reservations, revenue, and service operations on the other.</p></div>
            <div className="flex flex-wrap gap-3"><Link href="/rooms"><Button variant="gold"><BedDouble className="mr-2 h-4 w-4" />Browse live rooms</Button></Link><Link href="/login"><Button variant="outline" className="border-white/60 text-white hover:bg-white hover:text-midnight-950">Sign in to live account</Button></Link></div>
          </div>
        </div>
      </section>

      <div className="royal-container">
        <div className="relative z-10 -mt-5 overflow-hidden border-2 border-gold-300 bg-white shadow-xl">
          <div className="flex flex-col gap-3 bg-marble-50 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3 md:px-5">
            <div>
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-midnight-800 sm:text-xs sm:tracking-[0.16em]">Choose a perspective</p>
              <div className="mt-2 inline-flex rounded-md border-2 border-marble-300 bg-marble-100 p-1 sm:mt-2.5" role="tablist" aria-label="Demo mode">
                <button role="tab" aria-selected={!isHotel} onClick={() => setMode("guest")} className={`min-h-9 rounded px-3 py-1.5 text-xs font-heading font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson-700 sm:min-h-10 sm:px-3.5 sm:text-sm ${!isHotel ? "bg-crimson-700 text-white shadow-md" : "text-midnight-800 hover:bg-white hover:text-crimson-800"}`}>Guest experience</button>
                <button role="tab" aria-selected={isHotel} onClick={() => setMode("hotel")} className={`min-h-9 rounded px-3 py-1.5 text-xs font-heading font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson-700 sm:min-h-10 sm:px-3.5 sm:text-sm ${isHotel ? "bg-crimson-700 text-white shadow-md" : "text-midnight-800 hover:bg-white hover:text-crimson-800"}`}>Hotel operations</button>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-700/25 bg-white px-2.5 py-1.5 text-[11px] font-heading text-midnight-800 sm:self-center sm:gap-2 sm:px-3 sm:py-2 sm:text-xs"><BadgeCheck className="h-4 w-4 text-emerald-700" />{isHotel ? "Admin dashboard preview" : "Guest account preview"}</div>
          </div>
          <div className="demo-tabs-scrollbar flex gap-1 overflow-x-auto border-t border-marble-300 px-2 py-1.5 sm:px-3 sm:py-2" role="tablist" aria-label={isHotel ? "Hotel demo sections" : "Guest demo sections"}>
            {tabs.map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={activeTab === id} onClick={() => chooseTab(id)} className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 px-2.5 py-2 text-xs font-heading font-medium transition-colors sm:gap-2 sm:px-3 sm:py-2.5 md:px-4 md:text-sm ${activeTab === id ? "border-crimson-700 text-crimson-800" : "border-transparent text-midnight-700 hover:text-crimson-800"}`}><Icon className="h-4 w-4" />{label}</button>)}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2"><p className="font-display text-xl text-midnight-950">{isHotel ? "Hotel management" : "My Rajmahal"}</p><p className="text-xs text-marble-500">All names, bookings, amounts, and activity below are illustrative.</p></div>
        <div className="mt-4">{content}</div>
      </div>

      <section className="royal-container mt-12">
        <div className="border-t border-gold-300 py-8">
          <div className="mb-5">
            <p className="font-script text-gold-700">✦ Continue with the live hotel ✦</p>
            <h2 className="mt-1 font-display text-2xl text-midnight-950">Explore the real Rajmahal experience</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-marble-600">
              This page is a read-only sample preview. Check live room availability and make a real booking, explore current hotel experiences, or sign in to view your account. Live guest and hotel operations data is available only through the appropriate signed-in account.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { href: "/booking", icon: CalendarDays, title: "Book a stay", detail: "Check live availability and book a room." },
              { href: "/rooms", icon: BedDouble, title: "Browse rooms", detail: "Explore room types and details." },
              { href: "/offers", icon: Gift, title: "View offers", detail: "See current packages and promotions." },
              { href: "/amenities", icon: Hotel, title: "Hotel experiences", detail: "Explore dining, wellness, and amenities." },
              { href: "/events", icon: Building2, title: "Events and celebrations", detail: "Discover spaces for your special event." },
              { href: "/login", icon: Users, title: "Sign in to your account", detail: "Access guest or authorized hotel tools." },
            ].map(({ href, icon: Icon, title, detail }) => (
              <Link key={href} href={href} className="group flex items-center justify-between gap-4 border border-marble-200 bg-white p-4 transition-colors hover:border-gold-400 hover:bg-gold-50/30">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-crimson-50 text-crimson-700"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0">
                    <span className="block font-heading text-sm text-midnight-950">{title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-marble-500">{detail}</span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-marble-400 transition-transform group-hover:translate-x-1 group-hover:text-crimson-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}