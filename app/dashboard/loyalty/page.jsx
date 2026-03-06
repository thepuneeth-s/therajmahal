"use client";

import { useState, useEffect } from "react";
import {
  Crown,
  Star,
  Gift,
  ArrowRight,
  CheckCircle,
  Lock,
  Sparkles,
  TrendingUp,
  Award,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import useAuthStore from "@/stores/authStore";

const TIERS = [
  {
    name: "Bronze",
    minPoints: 0,
    color: "from-amber-600 to-amber-800",
    textColor: "text-amber-700",
    bgColor: "bg-amber-50",
    perks: ["5% dining discount", "Welcome drink", "Late check-out (subject to availability)"],
  },
  {
    name: "Silver",
    minPoints: 2000,
    color: "from-gray-400 to-gray-600",
    textColor: "text-gray-600",
    bgColor: "bg-gray-50",
    perks: ["10% dining discount", "Room upgrade (when available)", "Early check-in", "Spa discount 10%"],
  },
  {
    name: "Gold",
    minPoints: 5000,
    color: "from-gold-400 to-gold-600",
    textColor: "text-gold-600",
    bgColor: "bg-gold-50",
    perks: ["15% dining discount", "Guaranteed room upgrade", "Airport lounge access", "Spa discount 20%", "Late check-out guaranteed"],
  },
  {
    name: "Platinum",
    minPoints: 10000,
    color: "from-purple-500 to-purple-800",
    textColor: "text-purple-600",
    bgColor: "bg-purple-50",
    perks: ["20% dining discount", "Suite upgrade", "Personal butler", "Complimentary spa", "Airport transfer", "Exclusive events", "All Gold perks"],
  },
];

const REWARDS = [
  { id: 1, name: "Complimentary Breakfast for 2", points: 500, available: true, icon: "🍳" },
  { id: 2, name: "60-min Spa Treatment", points: 1000, available: true, icon: "💆" },
  { id: 3, name: "Room Upgrade Voucher", points: 1500, available: true, icon: "🏰" },
  { id: 4, name: "Airport Transfer (Return)", points: 2000, available: true, icon: "🚗" },
  { id: 5, name: "Sunday Royal Brunch for 2", points: 800, available: true, icon: "🥂" },
  { id: 6, name: "Free Night Stay (Heritage Room)", points: 5000, available: false, icon: "🌙" },
];

export default function LoyaltyPage() {
  const { user, profile } = useAuthStore();
  const [activeTab, setActiveTab] = useState("rewards");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const CURRENT_POINTS = profile?.loyalty_points || 0;
  const CURRENT_TIER = profile?.loyalty_tier || "Bronze";
  const currentTierIdx = TIERS.findIndex((t) => t.name === CURRENT_TIER);
  const NEXT_TIER = currentTierIdx < TIERS.length - 1 ? TIERS[currentTierIdx + 1].name : "Platinum";
  const nextTierPoints = currentTierIdx < TIERS.length - 1 ? TIERS[currentTierIdx + 1].minPoints : TIERS[TIERS.length - 1].minPoints;
  const POINTS_TO_NEXT = Math.max(0, nextTierPoints - CURRENT_POINTS);

  // Fetch loyalty transactions
  useEffect(() => {
    async function loadHistory() {
      if (!user) { setLoading(false); return; }
      try {
        const res = await fetch(`/api/bookings?userId=${user.id}`);
        const data = await res.json();
        const bookings = Array.isArray(data) ? data : data.bookings || [];
        // Derive history from bookings
        const derived = bookings
          .filter(b => b.loyalty_points_earned > 0 || b.status === "checked-out" || b.status === "confirmed")
          .map(b => ({
            date: new Date(b.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
            desc: `${b.rooms?.name || "Room"} — ${b.nights || 1} night${(b.nights || 1) > 1 ? "s" : ""}`,
            points: b.loyalty_points_earned || 0,
            type: "earned",
          }));
        setHistory(derived);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadHistory();
  }, [user]);

  return (
    <div className="space-y-8">
      {/* Hero Card */}
      <div className="bg-gradient-to-br from-midnight-900 via-midnight-800 to-crimson-900 rounded-2xl p-8 text-marble-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern-royal.svg')]" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-6 h-6 text-gold-400" />
              <span className="font-heading text-gold-400 uppercase text-sm tracking-widest">Royal Rewards</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl text-marble-50 mb-1">{CURRENT_TIER} Member</h1>
            <p className="text-marble-400 font-body text-sm">Your journey to royal privileges</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-4xl font-display text-gold-400">{CURRENT_POINTS.toLocaleString('en-IN')}</p>
            <p className="text-marble-400 text-sm font-body">Available Points</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative z-10 mt-6">
          <div className="flex items-center justify-between text-xs text-marble-400 mb-2">
            <span className="font-heading">{CURRENT_TIER}</span>
            <span className="font-heading">{NEXT_TIER}</span>
          </div>
          <div className="w-full bg-marble-50/10 rounded-full h-3">
            <div className="bg-gradient-to-r from-gold-400 to-gold-500 h-3 rounded-full transition-all" style={{ width: `${(CURRENT_POINTS / (CURRENT_POINTS + POINTS_TO_NEXT)) * 100}%` }} />
          </div>
          <p className="text-xs text-marble-400 mt-2 font-body">
            <Sparkles className="w-3 h-3 inline mr-1 text-gold-400" />
            {POINTS_TO_NEXT.toLocaleString('en-IN')} more points to reach {NEXT_TIER}
          </p>
        </div>
      </div>

      {/* Tier Comparison */}
      <div>
        <h2 className="font-display text-xl text-midnight-900 mb-4">Tier Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TIERS.map((tier) => {
            const isCurrent = tier.name === CURRENT_TIER;
            return (
              <Card key={tier.name} className={`border-gold-200/50 relative ${isCurrent ? "ring-2 ring-gold-400" : ""}`}>
                {isCurrent && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="vip">Current Tier</Badge>
                  </div>
                )}
                <CardContent className="p-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-3`}>
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <h3 className={`font-display text-lg ${tier.textColor}`}>{tier.name}</h3>
                  <p className="text-xs text-marble-500 font-body mb-3">{tier.minPoints.toLocaleString('en-IN')}+ points</p>
                  <ul className="space-y-2">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-xs font-body text-midnight-700">
                        <CheckCircle className={`w-3 h-3 mt-0.5 ${isCurrent || TIERS.indexOf(tier) < TIERS.findIndex(t => t.name === CURRENT_TIER) ? "text-green-600" : "text-marble-400"}`} />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Tabs: Rewards & History */}
      <div>
        <div className="flex gap-4 border-b border-marble-200 mb-6">
          {[
            { id: "rewards", label: "Redeem Rewards", icon: Gift },
            { id: "history", label: "Points History", icon: TrendingUp },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-heading border-b-2 transition-all ${
                activeTab === id
                  ? "border-crimson-700 text-crimson-700"
                  : "border-transparent text-marble-500 hover:text-midnight-700"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "rewards" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {REWARDS.map((reward) => {
              const canRedeem = CURRENT_POINTS >= reward.points && reward.available;
              return (
                <Card key={reward.id} className={`border-gold-200/50 ${!canRedeem ? "opacity-60" : ""}`}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-3xl">{reward.icon}</span>
                      <span className="font-display text-crimson-700 text-sm">{reward.points.toLocaleString('en-IN')} pts</span>
                    </div>
                    <h3 className="font-heading text-sm text-midnight-900 mb-3">{reward.name}</h3>
                    <Button
                      variant={canRedeem ? "gold" : "outline"}
                      size="sm"
                      className="w-full"
                      disabled={!canRedeem}
                    >
                      {!reward.available ? (
                        <><Lock className="w-4 h-4 mr-1" /> Not Available</>
                      ) : canRedeem ? (
                        <>Redeem <ArrowRight className="w-4 h-4 ml-1" /></>
                      ) : (
                        <>Need {(reward.points - CURRENT_POINTS).toLocaleString()} more pts</>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {activeTab === "history" && (
          <Card className="border-gold-200/50">
            <CardContent className="p-0">
              <div className="divide-y divide-marble-200">
                {loading ? (
                  <div className="p-8 text-center">
                    <div className="inline-block w-8 h-8 border-3 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-3" />
                    <p className="text-marble-500 font-body text-sm">Loading history...</p>
                  </div>
                ) : history.length > 0 ? (
                  history.map((entry, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-marble-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        entry.type === "earned" ? "bg-green-50" : entry.type === "redeemed" ? "bg-red-50" : "bg-gold-50"
                      }`}>
                        {entry.type === "earned" ? (
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        ) : entry.type === "redeemed" ? (
                          <Gift className="w-5 h-5 text-red-600" />
                        ) : (
                          <Award className="w-5 h-5 text-gold-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-heading text-sm text-midnight-800">{entry.desc}</p>
                        <p className="text-xs text-marble-500 font-body">{entry.date}</p>
                      </div>
                    </div>
                    <span className={`font-display text-sm ${entry.points > 0 ? "text-green-600" : "text-red-600"}`}>
                      {entry.points > 0 ? "+" : ""}{entry.points.toLocaleString()} pts
                    </span>
                  </div>
                ))
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-marble-500 font-body text-sm">No loyalty history yet. Book a stay to earn points!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
