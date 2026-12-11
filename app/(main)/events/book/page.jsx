"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  PartyPopper, Users, User, Calendar, Phone, Mail, Crown,
  ChevronRight, ChevronLeft, Star, Minus, Plus, Check,
  ShieldCheck, Sparkles, MapPin, Music2, Camera, UtensilsCrossed,
  Wine, Gift, Building2, Briefcase, Cake, Clock
} from "lucide-react";
import { Button } from "@/components/ui/Button";

const EVENT_TYPES_MAP = {
  weddings: { name: "Royal Wedding", icon: Crown, color: "from-crimson-600 to-crimson-800" },
  corporate: { name: "Corporate Event", icon: Briefcase, color: "from-midnight-600 to-midnight-800" },
  festivals: { name: "Festival Celebration", icon: Sparkles, color: "from-saffron-500 to-saffron-700" },
  milestone: { name: "Milestone Celebration", icon: Cake, color: "from-purple-500 to-purple-700" },
};

const VENUE_OPTIONS = [
  { id: "diwan", name: "Diwan-i-Am Hall", capacity: "Up to 500", type: "Grand Ballroom" },
  { id: "sheesh", name: "Sheesh Mahal", capacity: "Up to 80", type: "Mirror Palace" },
  { id: "gardens", name: "Royal Gardens", capacity: "Up to 300", type: "Outdoor Lawns" },
  { id: "terrace", name: "Durbar Terrace", capacity: "Up to 120", type: "Rooftop Venue" },
  { id: "undecided", name: "Help Me Choose", capacity: "Any size", type: "Consult with planner" },
];

const SERVICE_OPTIONS = [
  { id: "catering", label: "Royal Catering (Multi-cuisine)", icon: UtensilsCrossed },
  { id: "entertainment", label: "Live Entertainment & Music", icon: Music2 },
  { id: "photography", label: "Photography & Videography", icon: Camera },
  { id: "beverage", label: "Premium Beverage Packages", icon: Wine },
  { id: "favours", label: "Guest Favour Hampers", icon: Gift },
  { id: "accommodation", label: "Guest Room Block", icon: Building2 },
  { id: "decor", label: "Custom Décor & Theming", icon: Sparkles },
  { id: "transport", label: "Airport Transfers & Transport", icon: MapPin },
];

const BUDGET_RANGES = [
  "Under ₹5 Lakhs",
  "₹5 – ₹10 Lakhs",
  "₹10 – ₹25 Lakhs",
  "₹25 – ₹50 Lakhs",
  "₹50 Lakhs – ₹1 Crore",
  "Above ₹1 Crore",
  "Open / Flexible",
];

function EventsBookContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const eventType = searchParams.get("event") || "weddings";
  const eventInfo = EVENT_TYPES_MAP[eventType] || EVENT_TYPES_MAP["weddings"];
  const EventIcon = eventInfo.icon;

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1: Event details
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [guestCount, setGuestCount] = useState(50);
  const [eventDescription, setEventDescription] = useState("");

  // Step 2: Venue & services
  const [selectedVenue, setSelectedVenue] = useState("undecided");
  const [selectedServices, setSelectedServices] = useState([]);
  const [budgetRange, setBudgetRange] = useState("Open / Flexible");

  // Step 3: Guest accommodation
  const [needsRooms, setNeedsRooms] = useState(false);
  const [roomCount, setRoomCount] = useState(10);
  const [roomNights, setRoomNights] = useState(1);
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  // Step 4: Contact
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactRole, setContactRole] = useState("Host");
  const [preferredContact, setPreferredContact] = useState("email");

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-36 pb-20 bg-marble-50 min-h-screen">
        <div className="royal-container max-w-2xl text-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gold-200/50 p-10">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${eventInfo.color} flex items-center justify-center mx-auto mb-6`}>
              <EventIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-display text-3xl text-crimson-700 mb-3">Event Inquiry Submitted!</h1>
            <p className="font-body text-midnight-500 mb-6">
              Thank you, {contactName}! Our Events Director will review your
              <strong className="text-midnight-800"> {eventInfo.name}</strong> inquiry for {guestCount} guests
              and reach out within 24 hours with a customised proposal.
            </p>
            <div className="bg-gold-50 border border-gold-200 rounded-xl p-5 mb-6 text-left">
              <h3 className="font-heading text-sm text-gold-700 tracking-wider uppercase mb-3">Event Summary</h3>
              <div className="grid grid-cols-2 gap-2 text-sm font-body">
                <span className="text-midnight-500">Event Type:</span>
                <span className="text-midnight-800 font-semibold">{eventInfo.name}</span>
                {eventName && <><span className="text-midnight-500">Event Name:</span><span className="text-midnight-800">{eventName}</span></>}
                <span className="text-midnight-500">Expected Guests:</span>
                <span className="text-midnight-800">{guestCount}</span>
                {eventDate && <><span className="text-midnight-500">Date:</span><span className="text-midnight-800">{eventDate}{eventEndDate ? ` to ${eventEndDate}` : ""}</span></>}
                <span className="text-midnight-500">Venue:</span>
                <span className="text-midnight-800">{VENUE_OPTIONS.find((v) => v.id === selectedVenue)?.name}</span>
                <span className="text-midnight-500">Budget:</span>
                <span className="text-midnight-800">{budgetRange}</span>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="gold" onClick={() => router.push("/")}>Back to Home</Button>
              <Button variant="outline" onClick={() => router.push("/events")}>View Event Types</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16 bg-marble-50 min-h-screen">
      <div className="royal-container max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-gold-600 font-heading text-sm tracking-[0.3em] uppercase">
            ✦ Events Royal Booking ✦
          </span>
          <h1 className="font-display text-3xl md:text-4xl text-crimson-700 mt-2 mb-2">
            {eventInfo.name}
          </h1>
          <p className="font-body text-midnight-500">
            Host your extraordinary event at The Rajmahal Grand
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {["Event Details", "Venue & Services", "Accommodation & Extras", "Contact & Submit"].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-heading transition-all ${
                step > i + 1 ? "bg-green-500 text-white" : step === i + 1 ? "bg-crimson-700 text-white shadow-lg" : "bg-marble-200 text-midnight-400"
              }`}>
                {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`hidden md:block text-xs font-heading tracking-wide ${step === i + 1 ? "text-crimson-700" : "text-midnight-400"}`}>{label}</span>
              {i < 3 && <div className={`w-8 h-0.5 ${step > i + 1 ? "bg-green-400" : "bg-marble-200"}`} />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gold-200/50 p-6 md:p-10">

          {/* ━━ STEP 1: Event Details ━━ */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${eventInfo.color} flex items-center justify-center`}>
                  <EventIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Event Details</h2>
                  <p className="text-xs text-midnight-400 font-body">Tell us about your {eventInfo.name.toLowerCase()}</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Event Name / Title <span className="normal-case text-midnight-400 tracking-normal">(optional)</span>
                </label>
                <input type="text" value={eventName} onChange={(e) => setEventName(e.target.value)}
                  placeholder={eventType === "weddings" ? "E.g., Sharma-Patel Wedding" : eventType === "corporate" ? "E.g., Annual Sales Conference 2026" : "E.g., Grand Diwali Celebration"}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Event Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                    Event End Date <span className="normal-case text-midnight-400 tracking-normal">(if multi-day)</span>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input type="date" value={eventEndDate} onChange={(e) => setEventEndDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
              </div>

              {/* Guest Count */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Expected Number of Guests
                </label>
                <div className="flex items-center gap-4">
                  <button onClick={() => setGuestCount(Math.max(10, guestCount - 10))} disabled={guestCount <= 10}
                    className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center text-gold-700 hover:bg-gold-50 disabled:opacity-30 transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min="10"
                    max="500"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Math.max(10, Math.min(500, parseInt(e.target.value) || 10)))}
                    className="w-24 text-center font-heading text-2xl text-crimson-700 border border-marble-300 rounded-lg py-2 focus:border-gold-400 outline-none"
                  />
                  <button onClick={() => setGuestCount(Math.min(500, guestCount + 10))} disabled={guestCount >= 500}
                    className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center text-gold-700 hover:bg-gold-50 disabled:opacity-30 transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-midnight-400 font-body">guests</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Event Description / Vision
                </label>
                <textarea value={eventDescription} onChange={(e) => setEventDescription(e.target.value)}
                  placeholder="Describe your event — theme, style, key moments, special requirements..."
                  rows={4}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none" />
              </div>
            </div>
          )}

          {/* ━━ STEP 2: Venue & Services ━━ */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gold-50 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Venue & Services</h2>
                  <p className="text-xs text-midnight-400 font-body">Choose your space and services</p>
                </div>
              </div>

              {/* Venue Selection */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Preferred Venue
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VENUE_OPTIONS.map((venue) => (
                    <button
                      key={venue.id}
                      onClick={() => setSelectedVenue(venue.id)}
                      className={`text-left px-4 py-4 rounded-xl border transition-all ${
                        selectedVenue === venue.id
                          ? "bg-gold-50 border-gold-400 shadow-sm"
                          : "bg-white border-marble-200 hover:border-gold-300"
                      }`}
                    >
                      <p className={`font-heading text-sm tracking-wide ${selectedVenue === venue.id ? "text-gold-800" : "text-midnight-700"}`}>
                        {venue.name}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[11px] text-midnight-400 font-body">{venue.type}</span>
                        <span className="text-[11px] text-gold-600 font-body">{venue.capacity}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Services Needed (select all)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICE_OPTIONS.map((service) => {
                    const Icon = service.icon;
                    const isSelected = selectedServices.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all ${
                          isSelected ? "bg-crimson-50 border-crimson-400 text-crimson-700" : "bg-white border-marble-200 text-midnight-600 hover:border-gold-300"
                        }`}
                      >
                        <div className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${
                          isSelected ? "bg-crimson-600 border-crimson-600" : "border-marble-300"
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <Icon className={`w-4 h-4 flex-shrink-0 ${isSelected ? "text-crimson-500" : "text-midnight-400"}`} />
                        <span className="font-body text-sm">{service.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Estimated Budget Range
                </label>
                <select value={budgetRange} onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all">
                  {BUDGET_RANGES.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* ━━ STEP 3: Accommodation & Extras ━━ */}
          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-peacock-50 rounded-full flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-peacock-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Accommodation & Extras</h2>
                  <p className="text-xs text-midnight-400 font-body">Rooms for your guests and additional needs</p>
                </div>
              </div>

              {/* Guest Accommodation */}
              <div className="mb-6 bg-peacock-50 border border-peacock-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <input
                      type="checkbox"
                      id="needsRooms"
                      checked={needsRooms}
                      onChange={(e) => setNeedsRooms(e.target.checked)}
                      className="w-5 h-5 rounded border-marble-300 text-peacock-600 focus:ring-peacock-400"
                    />
                  </div>
                  <label htmlFor="needsRooms" className="cursor-pointer">
                    <span className="font-heading text-sm text-midnight-800 tracking-wide block">
                      Need Guest Room Accommodation?
                    </span>
                    <span className="text-xs text-midnight-500 font-body">
                      Block rooms at special group rates for your event guests
                    </span>
                  </label>
                </div>

                {needsRooms && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-peacock-200">
                    <div>
                      <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Number of Rooms</label>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setRoomCount(Math.max(1, roomCount - 1))} disabled={roomCount <= 1}
                          className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 disabled:opacity-30 transition-colors">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-heading text-xl text-midnight-800 w-8 text-center">{roomCount}</span>
                        <button onClick={() => setRoomCount(Math.min(100, roomCount + 1))}
                          className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Number of Nights</label>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setRoomNights(Math.max(1, roomNights - 1))} disabled={roomNights <= 1}
                          className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 disabled:opacity-30 transition-colors">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-heading text-xl text-midnight-800 w-8 text-center">{roomNights}</span>
                        <button onClick={() => setRoomNights(Math.min(7, roomNights + 1))}
                          className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Dietary Notes */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Dietary Requirements / Restrictions
                </label>
                <textarea value={dietaryNotes} onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="E.g., 60% vegetarian, Jain food needed, nut-free options, halal..."
                  rows={3}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none" />
              </div>

              {/* Special Requests */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Any Other Special Requirements
                </label>
                <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Parking, security, AV equipment, rehearsal time, accessibility needs, decorators..."
                  rows={3}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none" />
              </div>
            </div>
          )}

          {/* ━━ STEP 4: Contact & Submit ━━ */}
          {step === 4 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-crimson-50 rounded-full flex items-center justify-center">
                  <Crown className="w-5 h-5 text-crimson-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Contact & Submit</h2>
                  <p className="text-xs text-midnight-400 font-body">Our Events Director will reach out with a customised proposal</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Your Role</label>
                  <select value={contactRole} onChange={(e) => setContactRole(e.target.value)}
                    className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all">
                    <option>Host</option>
                    <option>Event Planner</option>
                    <option>Family Member</option>
                    <option>Corporate Admin</option>
                    <option>Wedding Planner</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Preferred Contact Method</label>
                <div className="flex gap-3">
                  {[
                    { id: "email", label: "Email" },
                    { id: "phone", label: "Phone Call" },
                    { id: "whatsapp", label: "WhatsApp" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPreferredContact(method.id)}
                      className={`px-4 py-2 rounded-full text-sm font-heading tracking-wide transition-all ${
                        preferredContact === method.id
                          ? "bg-crimson-700 text-white"
                          : "bg-marble-100 text-midnight-600 hover:bg-marble-200"
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gold-50 border border-gold-200 rounded-xl p-5 mb-6">
                <h3 className="font-heading text-sm text-gold-700 tracking-wider uppercase mb-4">Event Inquiry Summary</h3>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between"><span className="text-midnight-500">Event Type</span><span className="text-midnight-800 font-semibold">{eventInfo.name}</span></div>
                  {eventName && <div className="flex justify-between"><span className="text-midnight-500">Event Name</span><span className="text-midnight-800">{eventName}</span></div>}
                  <div className="flex justify-between"><span className="text-midnight-500">Expected Guests</span><span className="text-midnight-800">{guestCount}</span></div>
                  {eventDate && <div className="flex justify-between"><span className="text-midnight-500">Date</span><span className="text-midnight-800">{eventDate}{eventEndDate ? ` – ${eventEndDate}` : ""}</span></div>}
                  <div className="flex justify-between"><span className="text-midnight-500">Venue</span><span className="text-midnight-800">{VENUE_OPTIONS.find((v) => v.id === selectedVenue)?.name}</span></div>
                  {selectedServices.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-midnight-500">Services</span>
                      <span className="text-midnight-800 text-right">{selectedServices.length} selected</span>
                    </div>
                  )}
                  <div className="flex justify-between"><span className="text-midnight-500">Budget Range</span><span className="text-midnight-800">{budgetRange}</span></div>
                  {needsRooms && <div className="flex justify-between"><span className="text-midnight-500">Guest Rooms</span><span className="text-midnight-800">{roomCount} rooms × {roomNights} night{roomNights > 1 ? "s" : ""}</span></div>}
                </div>
              </div>

              <p className="text-[11px] text-midnight-400 font-body mb-4">
                <ShieldCheck className="w-3.5 h-3.5 inline mr-1 text-green-500" />
                No payment or commitment required. Our Events Director will create a tailored proposal for your review.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-4 border-t border-marble-200">
            {step > 1 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                <ChevronLeft className="w-4 h-4 mr-1" /> Back
              </Button>
            ) : (
              <Button variant="outline" onClick={() => router.push("/events")}>
                <ChevronLeft className="w-4 h-4 mr-1" /> Back to Events
              </Button>
            )}
            {step < 4 ? (
              <Button variant="gold" onClick={() => setStep(step + 1)}>
                Continue <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button variant="gold" onClick={handleSubmit} disabled={!contactName || !contactEmail || !contactPhone}>
                <PartyPopper className="w-4 h-4 mr-2" /> Submit Event Inquiry
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EventsBookPage() {
  return (
    <Suspense fallback={
      <div className="pt-36 pb-16 bg-marble-50 min-h-screen flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin" />
      </div>
    }>
      <EventsBookContent />
    </Suspense>
  );
}
