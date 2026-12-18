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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/Modal";
import useAuthStore from "@/stores/authStore";
import { REWARDS } from "@/lib/loyalty-rewards";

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

export default function LoyaltyPage() {
  const { user, profile } = useAuthStore();
  const [activeTab, setActiveTab] = useState("rewards");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReward, setSelectedReward] = useState(null);
  const [redeeming, setRedeeming] = useState(false);
  const [redemptionError, setRedemptionError] = useState("");
  const [redemptionSuccess, setRedemptionSuccess] = useState("");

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
        const [bookingResponse, loyaltyResponse] = await Promise.all([
          fetch("/api/bookings?limit=100"),
          fetch("/api/loyalty?limit=100"),
        ]);
        if (!bookingResponse.ok || !loyaltyResponse.ok) throw new Error("Unable to load points history");
        const [bookingData, loyaltyData] = await Promise.all([
          bookingResponse.json(),
          loyaltyResponse.json(),
        ]);
        const bookings = bookingData.bookings || [];
        const transactions = loyaltyData.transactions || [];
        const linkedBookingIds = new Set(transactions.map((entry) => entry.booking_id).filter(Boolean));
        const ledgerEntries = transactions.map((entry) => ({
          id: entry.id,
          date: new Date(entry.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
          sortDate: entry.created_at,
          desc: entry.description || "Loyalty points activity",
          points: entry.points,
          type: entry.type,
        }));
        const derived = bookings
          .filter((booking) => booking.loyalty_points_earned > 0 && !linkedBookingIds.has(booking.id))
          .map((booking) => ({
            id: `booking-${booking.id}`,
            date: new Date(booking.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
            sortDate: booking.created_at,
            desc: `${booking.rooms?.name || "Room"} - ${booking.nights || 1} night${(booking.nights || 1) > 1 ? "s" : ""}`,
            points: booking.loyalty_points_earned,
            type: "earned",
          }));
        setHistory([...ledgerEntries, ...derived]
          .sort((left, right) => new Date(right.sortDate) - new Date(left.sortDate))
          .map(({ sortDate, ...entry }) => entry));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadHistory();
  }, [user]);

  const handleRedeem = async () => {
    if (!selectedReward || redeeming) return;
    setRedeeming(true);
    setRedemptionError("");
    try {
      const response = await fetch("/api/loyalty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rewardId: selectedReward.id }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to redeem this reward");

      useAuthStore.setState((state) => ({
        profile: state.profile ? { ...state.profile, ...data.profile } : data.profile,
      }));
      const redeemedAt = new Date();
      setHistory((current) => [{
        id: `redemption-${redeemedAt.getTime()}`,
        date: redeemedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        desc: `Redeemed: ${data.reward.name}`,
        points: -data.reward.points,
        type: "redeemed",
      }, ...current]);
      setRedemptionSuccess(`${data.reward.name} has been redeemed.`);
    } catch (error) {
      setRedemptionError(error.message || "Unable to redeem this reward");
    } finally {
      setRedeeming(false);
    }
  };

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
                      onClick={() => {
                        setSelectedReward(reward);
                        setRedemptionError("");
                        setRedemptionSuccess("");
                      }}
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

      <Dialog
        open={Boolean(selectedReward)}
        onOpenChange={(open) => {
          if (!open && !redeeming) {
            setSelectedReward(null);
            setRedemptionError("");
            setRedemptionSuccess("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{redemptionSuccess ? "Reward redeemed" : "Confirm redemption"}</DialogTitle>
            <DialogDescription>
              {redemptionSuccess || (selectedReward
                ? `${selectedReward.name} will use ${selectedReward.points.toLocaleString("en-IN")} points.`
                : "Choose a reward to redeem.")}
            </DialogDescription>
          </DialogHeader>
          {redemptionError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {redemptionError}
            </p>
          )}
          <DialogFooter>
            {redemptionSuccess ? (
              <Button
                variant="gold"
                onClick={() => {
                  setSelectedReward(null);
                  setRedemptionSuccess("");
                }}
              >
                Done
              </Button>
            ) : (
              <>
                <Button variant="outline" disabled={redeeming} onClick={() => setSelectedReward(null)}>
                  Cancel
                </Button>
                <Button variant="gold" disabled={redeeming || !selectedReward} onClick={handleRedeem}>
                  {redeeming ? "Redeeming..." : "Confirm redemption"}
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
