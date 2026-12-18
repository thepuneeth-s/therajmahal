"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  Shield,
  Bell,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  Globe,
  Calendar,
  LogOut,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Separator } from "@/components/ui/Separator";
import useAuthStore from "@/stores/authStore";

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile: authProfile, updateProfile, logout } = useAuthStore();

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    nationality: "",
    address: "",
    avatar: null,
  });
  const [activeTab, setActiveTab] = useState("personal");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  // Load profile from auth store
  useEffect(() => {
    if (authProfile) {
      const nameParts = (authProfile.full_name || "").split(" ");
      setProfile({
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
        email: authProfile.email || user?.email || "",
        phone: authProfile.phone || "",
        dateOfBirth: authProfile.date_of_birth || "",
        nationality: authProfile.nationality || "",
        address: [authProfile.address, authProfile.city, authProfile.state, authProfile.country, authProfile.zip_code].filter(Boolean).join(", "),
        avatar: authProfile.avatar_url || null,
      });
    }
  }, [authProfile, user]);

  const handleSave = async () => {
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          full_name: `${profile.firstName} ${profile.lastName}`.trim(),
          phone: profile.phone,
          date_of_birth: profile.dateOfBirth || null,
          nationality: profile.nationality,
          address: profile.address,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      setSaveMsg("Profile saved successfully!");
      setTimeout(() => setSaveMsg(""), 3000);
    } catch (err) {
      setSaveMsg("Error saving profile");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      setLogoutError(error.message || "Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  };

  const tier = authProfile?.loyalty_tier || "Bronze";

  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payments", label: "Payment Methods", icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">My Profile</h1>
          <p className="text-marble-500 text-sm font-body">Manage your account settings and preferences</p>
        </div>
        <Button variant="outline" onClick={handleLogout} disabled={loggingOut}>
          <LogOut className="mr-2 h-4 w-4" />{loggingOut ? "Signing out..." : "Log Out"}
        </Button>
      </div>
      {logoutError && <p role="alert" className="text-sm text-crimson-700">{logoutError}</p>}

      {/* Avatar & Name Header */}
      <Card className="border-gold-200/50">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-crimson-700 to-crimson-900 flex items-center justify-center text-3xl text-marble-50 font-display">
              {profile.firstName[0]}{profile.lastName[0]}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-gold-400 rounded-full flex items-center justify-center shadow-md hover:bg-gold-500 transition-colors">
              <Camera className="w-4 h-4 text-midnight-900" />
            </button>
          </div>
          <div className="text-center sm:text-left">
            <h2 className="font-display text-xl text-midnight-900">{profile.firstName} {profile.lastName}</h2>
            <p className="text-marble-500 text-sm font-body">{profile.email}</p>
            <Badge variant="vip" className="mt-2">{tier} Member</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tab Nav */}
        <div className="lg:col-span-1">
          <Card className="border-gold-200/50">
            <CardContent className="p-2">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-heading transition-all ${
                    activeTab === id
                      ? "bg-crimson-700 text-marble-50"
                      : "text-midnight-700 hover:bg-marble-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Tab Content */}
        <div className="lg:col-span-3">
          {activeTab === "personal" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">First Name</label>
                    <Input value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Last Name</label>
                    <Input value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                    <Input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="pl-10" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                    <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="pl-10" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Date of Birth</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                      <Input type="date" value={profile.dateOfBirth} onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })} className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Nationality</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                      <Input value={profile.nationality} onChange={(e) => setProfile({ ...profile, nationality: e.target.value })} className="pl-10" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-marble-400" />
                    <textarea
                      value={profile.address}
                      onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                      rows={2}
                      className="w-full bg-white border border-marble-300 rounded-lg pl-10 pr-4 py-3 text-midnight-900 font-body placeholder:text-marble-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all resize-none"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  {saveMsg && <p className={`text-sm font-body ${saveMsg.includes("Error") ? "text-crimson-600" : "text-peacock-600"}`}>{saveMsg}</p>}
                  <Button variant="gold" onClick={handleSave} disabled={saving} className="ml-auto">
                    <Save className="w-4 h-4 mr-2" /> {saving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Update your password and security preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Current Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                    <Input type={showCurrentPassword ? "text" : "password"} placeholder="Enter current password" className="pl-10 pr-10" />
                    <button onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-marble-400 hover:text-midnight-600">
                      {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                    <Input type={showNewPassword ? "text" : "password"} placeholder="Enter new password" className="pl-10 pr-10" />
                    <button onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-marble-400 hover:text-midnight-600">
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Confirm New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                    <Input type="password" placeholder="Confirm new password" className="pl-10" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button variant="gold">
                    <Shield className="w-4 h-4 mr-2" /> Update Password
                  </Button>
                </div>
                <Separator />
                <div>
                  <h3 className="font-heading text-sm text-midnight-800 mb-3">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between p-4 bg-marble-50 rounded-lg">
                    <div>
                      <p className="font-heading text-sm text-midnight-800">2FA Status</p>
                      <p className="text-xs text-marble-500 font-body">Add an extra layer of security</p>
                    </div>
                    <Button variant="outline" size="sm">Enable 2FA</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose what notifications you receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "Booking Confirmations", desc: "Get notified when your booking is confirmed", default: true },
                  { title: "Check-in Reminders", desc: "Receive reminders before your check-in date", default: true },
                  { title: "Special Offers", desc: "Be the first to know about exclusive deals", default: true },
                  { title: "Loyalty Rewards", desc: "Updates on points and tier progress", default: true },
                  { title: "Newsletter", desc: "Monthly newsletter with travel inspiration", default: false },
                  { title: "SMS Notifications", desc: "Receive important updates via SMS", default: false },
                ].map((pref) => (
                  <div key={pref.title} className="flex items-center justify-between p-4 bg-marble-50 rounded-lg">
                    <div>
                      <p className="font-heading text-sm text-midnight-800">{pref.title}</p>
                      <p className="text-xs text-marble-500 font-body">{pref.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={pref.default} className="sr-only peer" />
                      <div className="w-10 h-6 bg-marble-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-crimson-700"></div>
                    </label>
                  </div>
                ))}
                <div className="flex justify-end pt-2">
                  <Button variant="gold">
                    <Save className="w-4 h-4 mr-2" /> Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "payments" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Manage your saved payment methods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { type: "Visa", last4: "4242", expiry: "12/26", isDefault: true },
                  { type: "Mastercard", last4: "8888", expiry: "03/25", isDefault: false },
                ].map((card) => (
                  <div key={card.last4} className={`flex items-center justify-between p-4 rounded-lg border ${card.isDefault ? "border-gold-400 bg-gold-50/50" : "border-marble-200 bg-marble-50"}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-midnight-100 rounded flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-midnight-600" />
                      </div>
                      <div>
                        <p className="font-heading text-sm text-midnight-800">{card.type} •••• {card.last4}</p>
                        <p className="text-xs text-marble-500 font-body">Expires {card.expiry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {card.isDefault && <Badge variant="vip">Default</Badge>}
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">Remove</Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-2">
                  <CreditCard className="w-4 h-4 mr-2" /> Add Payment Method
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
