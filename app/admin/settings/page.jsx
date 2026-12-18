"use client";

import { useState } from "react";
import {
  Save,
  Hotel,
  Mail,
  Phone,
  MapPin,
  Globe,
  Bell,
  Shield,
  CreditCard,
  Palette,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Separator } from "@/components/ui/Separator";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "General", icon: Hotel },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "policies", label: "Policies", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-midnight-900">Settings</h1>
        <p className="text-marble-500 text-sm font-body">Manage hotel settings and preferences</p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-4 xl:gap-6">
        {/* Sidebar Tabs */}
        <div>
          <Card className="border-gold-200/50">
            <CardContent className="flex gap-1 overflow-x-auto p-2 xl:flex-col xl:overflow-visible">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 text-xs font-heading transition-all sm:text-sm xl:w-full xl:px-4 ${
                    activeTab === id ? "bg-crimson-700 text-marble-50" : "text-midnight-700 hover:bg-marble-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="min-w-0 xl:col-span-3">
          {activeTab === "general" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Basic hotel information and contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Hotel Name</label>
                    <Input defaultValue="The Rajmahal Grand Hotels" />
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Tagline</label>
                    <Input defaultValue="Where Heritage Meets Luxury" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                    <Input defaultValue="info@therajmahalgrand.com" className="pl-10" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                      <Input defaultValue="+91 141 234 5678" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Website</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                      <Input defaultValue="www.therajmahalgrand.com" className="pl-10" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-marble-400" />
                    <textarea
                      defaultValue="Civil Lines, Jaipur, Rajasthan 302006, India"
                      rows={2}
                      className="w-full bg-white border border-marble-300 rounded-lg pl-10 pr-4 py-3 text-midnight-900 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all resize-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Check-in Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                      <Input defaultValue="14:00" type="time" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Check-out Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-400" />
                      <Input defaultValue="11:00" type="time" className="pl-10" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button variant="gold">
                    <Save className="w-4 h-4 mr-2" /> Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure email and alert preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "New Booking Alert", desc: "Get notified when a new booking is made", default: true },
                  { title: "Cancellation Alert", desc: "Get notified when a booking is cancelled", default: true },
                  { title: "Low Occupancy Alert", desc: "Alert when occupancy drops below 50%", default: true },
                  { title: "Review Notification", desc: "Get notified on new guest reviews", default: true },
                  { title: "Payment Alerts", desc: "Notifications for payment events", default: true },
                  { title: "Daily Summary", desc: "Receive daily performance summary email", default: false },
                  { title: "Weekly Report", desc: "Weekly revenue and analytics report", default: true },
                ].map((pref) => (
                  <div key={pref.title} className="flex items-center justify-between p-4 bg-marble-50 rounded-lg">
                    <div>
                      <p className="font-heading text-sm text-midnight-800">{pref.title}</p>
                      <p className="text-xs text-marble-500 font-body">{pref.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={pref.default} className="sr-only peer" />
                      <div className="w-10 h-6 bg-marble-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-crimson-700"></div>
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

          {activeTab === "payment" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Payment Settings</CardTitle>
                <CardDescription>Configure payment gateways and billing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-marble-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-purple-700" />
                      </div>
                      <div>
                        <p className="font-heading text-sm text-midnight-800">Razorpay</p>
                        <p className="text-xs text-marble-500 font-body">Primary payment processor</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-heading">Connected</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Publishable Key</label>
                      <Input defaultValue="pk_live_xxxx...xxxx" type="password" />
                    </div>
                    <div>
                      <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Secret Key</label>
                      <Input defaultValue="sk_live_xxxx...xxxx" type="password" />
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Currency</label>
                  <select className="w-full bg-white border border-marble-300 rounded-lg px-4 py-3 text-midnight-900 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400">
                    <option>INR (₹) – Indian Rupee</option>
                    <option>USD ($) – US Dollar</option>
                    <option>EUR (€) – Euro</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">GST Rate (%)</label>
                  <Input defaultValue="18" type="number" />
                </div>
                <div className="flex justify-end">
                  <Button variant="gold">
                    <Save className="w-4 h-4 mr-2" /> Save Payment Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "policies" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Hotel Policies</CardTitle>
                <CardDescription>Cancellation, refund, and other policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Cancellation Policy</label>
                  <textarea
                    rows={4}
                    defaultValue="Free cancellation up to 48 hours before check-in. Cancellation within 48 hours will incur a charge of one night's stay. No-shows will be charged the full booking amount."
                    className="w-full bg-white border border-marble-300 rounded-lg px-4 py-3 text-midnight-900 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all resize-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Refund Policy</label>
                  <textarea
                    rows={3}
                    defaultValue="Refunds are processed within 5-7 business days. For credit card payments, the refund will appear on your statement within 2 billing cycles."
                    className="w-full bg-white border border-marble-300 rounded-lg px-4 py-3 text-midnight-900 font-body focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all resize-none"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Min. Booking Advance (days)</label>
                    <Input defaultValue="1" type="number" />
                  </div>
                  <div>
                    <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Max. Booking Advance (days)</label>
                    <Input defaultValue="365" type="number" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button variant="gold">
                    <Save className="w-4 h-4 mr-2" /> Save Policies
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "appearance" && (
            <Card className="border-gold-200/50">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize the look and feel of your website</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Primary Color</label>
                  <div className="flex items-center gap-3">
                    <input type="color" defaultValue="#8B0000" className="w-10 h-10 rounded border-0 cursor-pointer" />
                    <Input defaultValue="#8B0000" className="max-w-40" />
                    <span className="text-xs text-marble-500 font-body">Crimson Royal</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-2">Accent Color</label>
                  <div className="flex items-center gap-3">
                    <input type="color" defaultValue="#D4AF37" className="w-10 h-10 rounded border-0 cursor-pointer" />
                    <Input defaultValue="#D4AF37" className="max-w-40" />
                    <span className="text-xs text-marble-500 font-body">Royal Gold</span>
                  </div>
                </div>
                <Separator />
                <div>
                  <label className="text-xs font-heading text-marble-600 uppercase tracking-wider block mb-3">Logo</label>
                  <div className="border-2 border-dashed border-marble-300 rounded-xl p-8 text-center hover:border-gold-400 transition-colors cursor-pointer">
                    <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center text-3xl mx-auto mb-3">🏰</div>
                    <p className="text-sm text-marble-500 font-body">Click to upload new logo</p>
                    <p className="text-xs text-marble-400 font-body">PNG, SVG or JPG (max 2MB)</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button variant="gold">
                    <Save className="w-4 h-4 mr-2" /> Save Appearance
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
