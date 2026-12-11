"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Heart, User, Calendar, Phone, Mail, Crown,
  ChevronRight, ChevronLeft, Star, Camera, Wine, Music2,
  Sparkles, Gift, Check, ShieldCheck, Flower2
} from "lucide-react";
import { Button } from "@/components/ui/Button";

const COUPLE_PACKAGES_MAP = {
  "romantic-escape": {
    name: "Romantic Royal Escape",
    duration: "2 Nights / 3 Days",
    price: "₹45,000",
    perNote: "per couple",
  },
  "honeymoon-maharaja": {
    name: "Maharaja Honeymoon",
    duration: "3 Nights / 4 Days",
    price: "₹85,000",
    perNote: "per couple",
  },
  "anniversary-celebration": {
    name: "Anniversary Celebration",
    duration: "2 Nights / 3 Days",
    price: "₹65,000",
    perNote: "per couple",
  },
};

const OCCASION_OPTIONS = [
  "Honeymoon",
  "Anniversary",
  "Proposal / Engagement",
  "Birthday",
  "Valentine's Day",
  "Just Because — Romantic Getaway",
  "Babymoon",
  "Other",
];

const ROMANTIC_ADDONS = [
  { id: "roses", label: "Rose Petal Room Decoration", icon: Flower2, price: "₹5,000" },
  { id: "photo", label: "Professional Couple Photoshoot", icon: Camera, price: "₹12,000" },
  { id: "wine", label: "Premium Wine & Cheese Platter", icon: Wine, price: "₹4,500" },
  { id: "music", label: "Private Live Ghazal Serenade", icon: Music2, price: "₹8,000" },
  { id: "spa", label: "Couples Ayurvedic Spa (90 min)", icon: Sparkles, price: "₹6,000" },
  { id: "dinner", label: "Candlelit Private Dinner Setup", icon: Star, price: "₹7,500" },
  { id: "cake", label: "Customised Celebration Cake", icon: Gift, price: "₹3,000" },
  { id: "stargazing", label: "Rooftop Stargazing with Desserts", icon: Star, price: "₹3,500" },
];

function CouplesBookContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("package") || "romantic-escape";
  const selectedPkg = COUPLE_PACKAGES_MAP[packageId] || COUPLE_PACKAGES_MAP["romantic-escape"];

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1: Couple details
  const [partner1Name, setPartner1Name] = useState("");
  const [partner2Name, setPartner2Name] = useState("");
  const [occasion, setOccasion] = useState("Honeymoon");
  const [occasionDate, setOccasionDate] = useState("");
  const [message, setMessage] = useState("");

  // Step 2: Stay preferences
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomPreference, setRoomPreference] = useState("king");
  const [floorPreference, setFloorPreference] = useState("any");

  // Step 3: Romantic add-ons
  const [selectedAddons, setSelectedAddons] = useState([]);

  // Step 4: Contact
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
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
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-rose-500" />
            </div>
            <h1 className="font-display text-3xl text-crimson-700 mb-3">Romance Awaits!</h1>
            <p className="font-body text-midnight-500 mb-6">
              Thank you, {partner1Name} &amp; {partner2Name}! Our Romance Concierge will craft your perfect
              <strong className="text-midnight-800"> {selectedPkg.name}</strong> experience and contact you
              within 24 hours.
            </p>
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 mb-6 text-left">
              <h3 className="font-heading text-sm text-rose-700 tracking-wider uppercase mb-3">Booking Summary</h3>
              <div className="grid grid-cols-2 gap-2 text-sm font-body">
                <span className="text-midnight-500">Package:</span>
                <span className="text-midnight-800 font-semibold">{selectedPkg.name}</span>
                <span className="text-midnight-500">Couple:</span>
                <span className="text-midnight-800">{partner1Name} &amp; {partner2Name}</span>
                <span className="text-midnight-500">Occasion:</span>
                <span className="text-midnight-800">{occasion}</span>
                {checkIn && <><span className="text-midnight-500">Check-in:</span><span className="text-midnight-800">{checkIn}</span></>}
                {selectedAddons.length > 0 && (
                  <><span className="text-midnight-500">Add-ons:</span><span className="text-midnight-800">{selectedAddons.length} selected</span></>
                )}
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="gold" onClick={() => router.push("/")}>Back to Home</Button>
              <Button variant="outline" onClick={() => router.push("/couples")}>View Couple Packages</Button>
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
            ✦ Couples Royal Booking ✦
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
          {["Couple Details", "Stay Preferences", "Romantic Add-ons", "Contact & Confirm"].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-heading transition-all ${
                step > i + 1 ? "bg-rose-500 text-white" : step === i + 1 ? "bg-crimson-700 text-white shadow-lg" : "bg-marble-200 text-midnight-400"
              }`}>
                {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`hidden md:block text-xs font-heading tracking-wide ${step === i + 1 ? "text-crimson-700" : "text-midnight-400"}`}>{label}</span>
              {i < 3 && <div className={`w-8 h-0.5 ${step > i + 1 ? "bg-rose-400" : "bg-marble-200"}`} />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gold-200/50 p-6 md:p-10">

          {/* ━━ STEP 1: Couple Details ━━ */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Couple Details</h2>
                  <p className="text-xs text-midnight-400 font-body">Tell us about the two of you</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Partner 1 Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="text" value={partner1Name} onChange={(e) => setPartner1Name(e.target.value)}
                      placeholder="First partner's full name"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Partner 2 Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="text" value={partner2Name} onChange={(e) => setPartner2Name(e.target.value)}
                      placeholder="Second partner's full name"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">What&apos;s the Occasion?</label>
                  <select value={occasion} onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all">
                    {OCCASION_OPTIONS.map((occ) => <option key={occ}>{occ}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Occasion Date (if any)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input type="date" value={occasionDate} onChange={(e) => setOccasionDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">
                  Personal Message / Surprise Note <span className="normal-case text-midnight-400 tracking-normal">(optional)</span>
                </label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)}
                  placeholder="E.g., 'Surprise anniversary setup — partner doesn't know yet!' or any personal message for decor..."
                  rows={3}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none" />
              </div>
            </div>
          )}

          {/* ━━ STEP 2: Stay Preferences ━━ */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gold-50 rounded-full flex items-center justify-center">
                  <Crown className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Stay Preferences</h2>
                  <p className="text-xs text-midnight-400 font-body">Customise your romantic stay</p>
                </div>
              </div>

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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Bed Preference</label>
                  <select value={roomPreference} onChange={(e) => setRoomPreference(e.target.value)}
                    className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all">
                    <option value="king">King Bed — Spacious & Romantic</option>
                    <option value="canopy">Four-Poster Canopy Bed</option>
                    <option value="terrace">Suite with Private Terrace</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Floor Preference</label>
                  <select value={floorPreference} onChange={(e) => setFloorPreference(e.target.value)}
                    className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body text-midnight-700 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all">
                    <option value="any">No Preference</option>
                    <option value="high">Higher Floor — City Views</option>
                    <option value="garden">Ground Floor — Garden Access</option>
                    <option value="pool">Pool View Level</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ━━ STEP 3: Romantic Add-ons ━━ */}
          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-midnight-800 tracking-wide">Romantic Add-ons</h2>
                  <p className="text-xs text-midnight-400 font-body">Make your stay unforgettable</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {ROMANTIC_ADDONS.map((addon) => {
                  const Icon = addon.icon;
                  const isSelected = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center gap-3 px-4 py-4 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "bg-rose-50 border-rose-400 shadow-sm"
                          : "bg-white border-marble-200 hover:border-gold-300"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isSelected ? "bg-rose-100" : "bg-marble-100"
                      }`}>
                        <Icon className={`w-5 h-5 ${isSelected ? "text-rose-500" : "text-midnight-400"}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-heading text-sm tracking-wide ${isSelected ? "text-rose-700" : "text-midnight-700"}`}>
                          {addon.label}
                        </p>
                        <p className="text-[11px] text-gold-600 font-body">{addon.price}</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        isSelected ? "bg-rose-500 border-rose-500" : "border-marble-300"
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedAddons.length > 0 && (
                <div className="bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 text-sm font-body text-rose-700">
                  <Heart className="w-4 h-4 inline mr-1" />
                  {selectedAddons.length} romantic experience{selectedAddons.length > 1 ? "s" : ""} selected — our team will coordinate everything
                </div>
              )}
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
                  <p className="text-xs text-midnight-400 font-body">We&apos;ll reach out to finalize your romantic booking</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Contact Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-400" />
                    <input type="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-heading text-midnight-600 tracking-wider uppercase block mb-2">Special Requests</label>
                <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Any dietary needs, allergies, surprise setups, early check-in requests..."
                  rows={3}
                  className="w-full px-4 py-3 border border-marble-300 rounded-lg text-sm font-body focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-all resize-none" />
              </div>

              {/* Summary */}
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 mb-6">
                <h3 className="font-heading text-sm text-rose-700 tracking-wider uppercase mb-4">Romantic Booking Summary</h3>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between"><span className="text-midnight-500">Package</span><span className="text-midnight-800 font-semibold">{selectedPkg.name}</span></div>
                  <div className="flex justify-between"><span className="text-midnight-500">Couple</span><span className="text-midnight-800">{partner1Name} &amp; {partner2Name}</span></div>
                  <div className="flex justify-between"><span className="text-midnight-500">Occasion</span><span className="text-midnight-800">{occasion}</span></div>
                  {occasionDate && <div className="flex justify-between"><span className="text-midnight-500">Occasion Date</span><span className="text-midnight-800">{occasionDate}</span></div>}
                  {checkIn && <div className="flex justify-between"><span className="text-midnight-500">Check-in</span><span className="text-midnight-800">{checkIn}</span></div>}
                  {checkOut && <div className="flex justify-between"><span className="text-midnight-500">Check-out</span><span className="text-midnight-800">{checkOut}</span></div>}
                  <div className="flex justify-between"><span className="text-midnight-500">Bed</span><span className="text-midnight-800">{roomPreference === "king" ? "King Bed" : roomPreference === "canopy" ? "Four-Poster Canopy" : "Suite with Terrace"}</span></div>
                  {selectedAddons.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-midnight-500">Add-ons</span>
                      <span className="text-midnight-800 text-right">{ROMANTIC_ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label).join(", ")}</span>
                    </div>
                  )}
                  <div className="border-t border-rose-300 pt-2 mt-2 flex justify-between">
                    <span className="font-heading font-bold text-midnight-900">Starting Price</span>
                    <span className="font-heading font-bold text-crimson-700">{selectedPkg.price}</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-midnight-400 font-body mb-4">
                <ShieldCheck className="w-3.5 h-3.5 inline mr-1 text-green-500" />
                No payment required now. Our Romance Concierge will contact you to confirm and personalise every detail.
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
              <Button variant="outline" onClick={() => router.push("/couples")}>
                <ChevronLeft className="w-4 h-4 mr-1" /> Back to Packages
              </Button>
            )}
            {step < 4 ? (
              <Button variant="gold" onClick={() => setStep(step + 1)}>
                Continue <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button variant="gold" onClick={handleSubmit} disabled={!partner1Name || !partner2Name || !contactEmail || !contactPhone}>
                <Heart className="w-4 h-4 mr-2" /> Submit Booking Request
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CouplesBookPage() {
  return (
    <Suspense fallback={
      <div className="pt-36 pb-16 bg-marble-50 min-h-screen flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin" />
      </div>
    }>
      <CouplesBookContent />
    </Suspense>
  );
}
