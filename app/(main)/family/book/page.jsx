"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Users, Baby, User, Calendar, Phone, Mail, MessageSquare,
  Crown, Star, ChevronRight, ChevronLeft, Minus, Plus,
  BedDouble, ShieldCheck, PartyPopper, Cake, UtensilsCrossed,
  Check, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/Button";

const FAMILY_PACKAGES_MAP = {
  "royal-family-retreat": {
    name: "Royal Family Retreat",
    duration: "2 Nights / 3 Days",
    price: "₹55,000",
    priceNum: 55000,
    perNote: "for family of 4",
  },
  "maharaja-family-experience": {
    name: "Maharaja Family Experience",
    duration: "3 Nights / 4 Days",
    price: "₹95,000",
    priceNum: 95000,
    perNote: "for family of 4",
  },
  "festive-family-fun": {
    name: "Festive Family Fun",
    duration: "3 Nights / 4 Days",
    price: "₹75,000",
    priceNum: 75000,
    perNote: "for family of 4",
  },
};

const SPECIAL_OCCASIONS = [
  "None",
  "Birthday Celebration",
  "Anniversary Trip",
  "Reunion / Get-together",
  "Festival Celebration",
  "Graduation Trip",
  "Other",
];

function FamilyBookContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("package") || "royal-family-retreat";
  const selectedPkg = FAMILY_PACKAGES_MAP[packageId] || FAMILY_PACKAGES_MAP["royal-family-retreat"];

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1: Family details
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(2);
  const [childrenAges, setChildrenAges] = useState(["", ""]);
  const [familyMembers, setFamilyMembers] = useState([
    { name: "", relation: "Father" },
    { name: "", relation: "Mother" },
  ]);

  // Step 2: Room & stay
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [separateChildRoom, setSeparateChildRoom] = useState(false);
  const [extraBeds, setExtraBeds] = useState(0);
  const [cribs, setCribs] = useState(0);

  // Step 3: Special requests
  const [specialOccasion, setSpecialOccasion] = useState("None");
  const [dietaryNeeds, setDietaryNeeds] = useState("");
  const [kidsActivities, setKidsActivities] = useState([]);
  const [specialRequests, setSpecialRequests] = useState("");

  // Step 4: Contact
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const KIDS_ACTIVITY_OPTIONS = [
    "Royal Play Zone",
    "Palace Garden Adventures",
    "Junior Chef Academy",
    "Little Maharaja Nursery",
    "Kids' Pool & Splash Zone",
    "Heritage Discovery Trail",
  ];

  const toggleActivity = (activity) => {
    setKidsActivities((prev) =>
      prev.includes(activity)
        ? prev.filter((a) => a !== activity)
        : [...prev, activity]
    );
  };

  const updateChildrenCount = (count) => {
    setChildren(count);
    setChildrenAges((prev) => {
      const newAges = [...prev];
      while (newAges.length < count) newAges.push("");
      return newAges.slice(0, count);
    });
  };

  const updateAdultsCount = (count) => {
    setAdults(count);
    setFamilyMembers((prev) => {
      const newMembers = [...prev];
      while (newMembers.length < count) newMembers.push({ name: "", relation: "" });
      return newMembers.slice(0, count);
    });
  };

  const updateMember = (index, field, value) => {
    setFamilyMembers((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-36 pb-20 bg-marble-50 min-h-screen">
        <div className="royal-container max-w-2xl text-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gold-200/50 p-10">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="font-display text-3xl text-crimson-700 mb-3">Booking Request Received!</h1>
            <p className="font-body text-midnight-500 mb-6">
              Thank you, {contactName}! Our Family Concierge will review your request for the
              <strong className="text-midnight-800"> {selectedPkg.name}</strong> package and contact you
              within 24 hours to confirm your royal family holiday.
            </p>
            <div className="bg-gold-50 border border-gold-200 rounded-xl p-5 mb-6 text-left">
              <h3 className="font-heading text-sm text-gold-700 tracking-wider uppercase mb-3">Booking Summary</h3>
              <div className="grid grid-cols-2 gap-2 text-sm font-body">
                <span className="text-midnight-500">Package:</span>
                <span className="text-midnight-800 font-semibold">{selectedPkg.name}</span>
                <span className="text-midnight-500">Adults:</span>
                <span className="text-midnight-800">{adults}</span>
                <span className="text-midnight-500">Children:</span>
                <span className="text-midnight-800">{children} <span className="text-green-600">(free)</span></span>
                {checkIn && <><span className="text-midnight-500">Check-in:</span><span className="text-midnight-800">{checkIn}</span></>}
                {checkOut && <><span className="text-midnight-500">Check-out:</span><span className="text-midnight-800">{checkOut}</span></>}
                {separateChildRoom && <><span className="text-midnight-500">Separate kids room:</span><span className="text-midnight-800">Yes</span></>}
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="gold" onClick={() => router.push("/")}>
                Back to Home
              </Button>
              <Button variant="outline" onClick={() => router.push("/family")}>
                View Family Packages
              </Button>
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
            ✦ Family Royal Booking ✦
          </span>
          <h1 className="font-display text-3xl md:text-4xl text-crimson-700 mt-2 mb-2">
            {selectedPkg.name}
          </h1>
          <p className="font-body text-midnight-500">
            {selectedPkg.duration} · Starting at {selectedPkg.price} {selectedPkg.perNote}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {["Family Details", "Room & Stay", "Special Requests", "Contact & Confirm"].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-heading transition-all ${
                step > i + 1
                  ? "bg-green-500 text-white"
                  : step === i + 1
                  ? "bg-crimson-700 text-white shadow-lg"
                  : "bg-marble-200 text-midnight-400"
              }`}>
                {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`hidden md:block text-xs font-heading tracking-wide ${
                step === i + 1 ? "text-crimson-700" : "text-midnight-400"
              }`}>{label}</span>
              {i < 3 && <div className={`w-8 h-0.5 ${step > i + 1 ? "bg-green-400" : "bg-marble-200"}`} />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gold-200/50 p-6 md:p-10">

          {/* ━━ STEP 1: Family Details ━━ */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-peacock-50 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-peacock-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Family Details</h2>
                  <p className="text-xs text-midnight-400 font-body">Tell us about your family</p>
                </div>
              </div>

              {/* Adults Count */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Number of Adults
                </label>
                <div className="flex items-center gap-4">
                  <button onClick={() => updateAdultsCount(Math.max(1, adults - 1))} disabled={adults <= 1}
                    className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center text-gold-700 hover:bg-gold-50 disabled:opacity-30 transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-heading text-2xl text-crimson-700 w-8 text-center">{adults}</span>
                  <button onClick={() => updateAdultsCount(Math.min(20, adults + 1))} disabled={adults >= 20}
                    className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center text-gold-700 hover:bg-gold-50 disabled:opacity-30 transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Family Member Names */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Family Members (Adults)
                </label>
                <div className="space-y-3">
                  {familyMembers.map((member, i) => (
                    <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                        <input
                          type="text"
                          placeholder={`Family member ${i + 1} name`}
                          value={member.name}
                          onChange={(e) => updateMember(i, "name", e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all"
                        />
                      </div>
                      <select
                        value={member.relation}
                        onChange={(e) => updateMember(i, "relation", e.target.value)}
                        className="px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all"
                      >
                        <option>Father</option>
                        <option>Mother</option>
                        <option>Grandfather</option>
                        <option>Grandmother</option>
                        <option>Uncle</option>
                        <option>Aunt</option>
                        <option>Sibling</option>
                        <option>Other</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              {/* Children Count */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Number of Children <span className="text-green-600 normal-case tracking-normal">(Stay FREE)</span>
                </label>
                <div className="flex items-center gap-4">
                  <button onClick={() => updateChildrenCount(Math.max(0, children - 1))} disabled={children <= 0}
                    className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center text-gold-700 hover:bg-gold-50 disabled:opacity-30 transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-heading text-2xl text-crimson-700 w-8 text-center">{children}</span>
                  <button onClick={() => updateChildrenCount(Math.min(10, children + 1))} disabled={children >= 10}
                    className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center text-gold-700 hover:bg-gold-50 disabled:opacity-30 transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Children Ages */}
              {children > 0 && (
                <div className="mb-6">
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                    Children&apos;s Ages
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {childrenAges.map((age, i) => (
                      <div key={i} className="relative">
                        <Baby className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-saffron-500" />
                        <input
                          type="number"
                          min="0"
                          max="17"
                          placeholder={`Child ${i + 1} age`}
                          value={age}
                          onChange={(e) => {
                            const next = [...childrenAges];
                            next[i] = e.target.value;
                            setChildrenAges(next);
                          }}
                          className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-green-600 font-body mt-2">
                    ✦ Children under 6 stay &amp; eat completely free
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ━━ STEP 2: Room & Stay ━━ */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gold-50 rounded-full flex items-center justify-center">
                  <BedDouble className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Room & Stay Preferences</h2>
                  <p className="text-xs text-midnight-400 font-body">Configure your rooms and stay dates</p>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Check-in Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Check-out Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
              </div>

              {/* Separate Children's Room */}
              {children > 0 && (
                <div className="mb-6 bg-peacock-50 border border-peacock-200 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      <input
                        type="checkbox"
                        id="separateRoom"
                        checked={separateChildRoom}
                        onChange={(e) => setSeparateChildRoom(e.target.checked)}
                        className="w-5 h-5 rounded border-marble-300 text-peacock-600 focus:ring-peacock-400"
                      />
                    </div>
                    <label htmlFor="separateRoom" className="cursor-pointer">
                      <span className="font-heading text-sm text-midnight-800 tracking-wide block">
                        Separate Room for Children
                      </span>
                      <span className="text-xs text-midnight-500 font-body">
                        An adjoining or nearby room for your children with supervision options. Additional charges may apply.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Extra Beds & Cribs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                    Extra Beds Needed
                  </label>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setExtraBeds(Math.max(0, extraBeds - 1))} disabled={extraBeds <= 0}
                      className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 disabled:opacity-30 transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-heading text-xl text-midnight-800 w-6 text-center">{extraBeds}</span>
                    <button onClick={() => setExtraBeds(Math.min(5, extraBeds + 1))}
                      className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-midnight-400 font-body mt-1">Complimentary with this package</p>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                    Baby Cribs Needed
                  </label>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setCribs(Math.max(0, cribs - 1))} disabled={cribs <= 0}
                      className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 disabled:opacity-30 transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-heading text-xl text-midnight-800 w-6 text-center">{cribs}</span>
                    <button onClick={() => setCribs(Math.min(3, cribs + 1))}
                      className="w-9 h-9 rounded-full border border-marble-300 flex items-center justify-center hover:bg-gold-50 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-midnight-400 font-body mt-1">Complimentary with this package</p>
                </div>
              </div>
            </div>
          )}

          {/* ━━ STEP 3: Special Requests ━━ */}
          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-saffron-50 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-saffron-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Special Requests</h2>
                  <p className="text-xs text-midnight-400 font-body">Make this trip even more special</p>
                </div>
              </div>

              {/* Special Occasion */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Celebrating a Special Occasion?
                </label>
                <select value={specialOccasion} onChange={(e) => setSpecialOccasion(e.target.value)}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all">
                  {SPECIAL_OCCASIONS.map((occ) => <option key={occ}>{occ}</option>)}
                </select>
              </div>

              {/* Kids Activities */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-3">
                  Kids&apos; Activities (select all that interest you)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {KIDS_ACTIVITY_OPTIONS.map((activity) => (
                    <button
                      key={activity}
                      onClick={() => toggleActivity(activity)}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-lg border text-sm font-body text-left transition-all ${
                        kidsActivities.includes(activity)
                          ? "bg-peacock-50 border-peacock-400 text-peacock-700"
                          : "bg-white border-marble-200 text-midnight-600 hover:border-gold-300"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${
                        kidsActivities.includes(activity) ? "bg-peacock-500 border-peacock-500" : "border-marble-300"
                      }`}>
                        {kidsActivities.includes(activity) && <Check className="w-3 h-3 text-white" />}
                      </div>
                      {activity}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary Needs */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Dietary Requirements / Allergies
                </label>
                <textarea
                  value={dietaryNeeds}
                  onChange={(e) => setDietaryNeeds(e.target.value)}
                  placeholder="E.g., Vegetarian, nut allergy, baby formula needed..."
                  rows={3}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none"
                />
              </div>

              {/* Other Requests */}
              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Any Other Special Requests
                </label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="E.g., Late check-in, connecting rooms, child-proof setup, birthday cake..."
                  rows={3}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none"
                />
              </div>
            </div>
          )}

          {/* ━━ STEP 4: Contact & Confirm ━━ */}
          {step === 4 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-crimson-50 rounded-full flex items-center justify-center">
                  <Crown className="w-5 h-5 text-crimson-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Contact & Confirm</h2>
                  <p className="text-xs text-midnight-400 font-body">We&apos;ll reach out to finalize your booking</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)}
                      placeholder="Lead guest's full name"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>

              {/* Booking Summary */}
              <div className="bg-gold-50 border border-gold-200 rounded-xl p-5 mb-6">
                <h3 className="font-heading text-sm text-gold-700 tracking-wider uppercase mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between"><span className="text-midnight-500">Package</span><span className="text-midnight-800 font-semibold">{selectedPkg.name}</span></div>
                  <div className="flex justify-between"><span className="text-midnight-500">Duration</span><span className="text-midnight-800">{selectedPkg.duration}</span></div>
                  <div className="flex justify-between"><span className="text-midnight-500">Adults</span><span className="text-midnight-800">{adults}</span></div>
                  <div className="flex justify-between"><span className="text-midnight-500">Children</span><span className="text-midnight-800">{children} <span className="text-green-600">(free)</span></span></div>
                  {checkIn && <div className="flex justify-between"><span className="text-midnight-500">Check-in</span><span className="text-midnight-800">{checkIn}</span></div>}
                  {checkOut && <div className="flex justify-between"><span className="text-midnight-500">Check-out</span><span className="text-midnight-800">{checkOut}</span></div>}
                  {separateChildRoom && <div className="flex justify-between"><span className="text-midnight-500">Separate kids room</span><span className="text-midnight-800">Yes</span></div>}
                  {extraBeds > 0 && <div className="flex justify-between"><span className="text-midnight-500">Extra beds</span><span className="text-midnight-800">{extraBeds}</span></div>}
                  {cribs > 0 && <div className="flex justify-between"><span className="text-midnight-500">Baby cribs</span><span className="text-midnight-800">{cribs}</span></div>}
                  {specialOccasion !== "None" && <div className="flex justify-between"><span className="text-midnight-500">Special occasion</span><span className="text-midnight-800">{specialOccasion}</span></div>}
                  {kidsActivities.length > 0 && <div className="flex justify-between"><span className="text-midnight-500">Kids activities</span><span className="text-midnight-800 text-right">{kidsActivities.join(", ")}</span></div>}
                  <div className="border-t border-gold-300 pt-2 mt-2 flex justify-between">
                    <span className="font-heading font-bold text-midnight-900">Starting Price</span>
                    <span className="font-heading font-bold text-crimson-700">{selectedPkg.price}</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-midnight-400 font-body mb-4">
                <ShieldCheck className="w-3.5 h-3.5 inline mr-1 text-green-500" />
                No payment required now. Our Family Concierge will contact you to confirm details and pricing before any charges.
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
              <Button variant="outline" onClick={() => router.push("/family")}>
                <ChevronLeft className="w-4 h-4 mr-1" /> Back to Packages
              </Button>
            )}
            {step < 4 ? (
              <Button variant="gold" onClick={() => setStep(step + 1)}>
                Continue <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button variant="gold" onClick={handleSubmit} disabled={!contactName || !contactEmail || !contactPhone}>
                <Crown className="w-4 h-4 mr-2" /> Submit Booking Request
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FamilyBookPage() {
  return (
    <Suspense fallback={
      <div className="pt-36 pb-16 bg-marble-50 min-h-screen flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin" />
      </div>
    }>
      <FamilyBookContent />
    </Suspense>
  );
}
