"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoModal, useLogoModal } from "@/components/ui/LogoModal";
import useAuthStore from "@/stores/authStore";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const logoModal = useLogoModal();
  const router = useRouter();

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all required fields");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      // Auto-login after successful registration
      const loginResult = await useAuthStore.getState().login(form.email.trim().toLowerCase(), form.password);
      if (loginResult.success) {
        router.push("/dashboard");
      } else {
        // Registration succeeded but auto-login failed — redirect to login page
        router.push("/login?registered=true");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <div className="bg-white/5 backdrop-blur-xl border border-gold-400/20 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <button onClick={logoModal.open} className="inline-block cursor-pointer">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 shadow-lg hover:scale-110 transition-transform">
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={64} height={64} className="w-full h-full object-cover" />
            </div>
          </button>
          <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />
          <h1 className="font-display text-2xl text-gold-400 tracking-wider mb-1">
            Join The Royal Family
          </h1>
          <p className="font-body text-marble-400 text-sm">
            Create your account at The Rajmahal Grand
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-red-400 text-sm font-body">
              {error}
            </div>
          )}
          <div>
            <label className="text-xs font-heading text-marble-400 tracking-wider uppercase block mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-500" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                className="w-full bg-white/5 border border-marble-400/20 rounded-lg pl-11 pr-4 py-3 text-marble-50 font-body placeholder:text-marble-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-heading text-marble-400 tracking-wider uppercase block mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-500" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-white/5 border border-marble-400/20 rounded-lg pl-11 pr-4 py-3 text-marble-50 font-body placeholder:text-marble-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-heading text-marble-400 tracking-wider uppercase block mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-500" />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-white/5 border border-marble-400/20 rounded-lg pl-11 pr-4 py-3 text-marble-50 font-body placeholder:text-marble-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-heading text-marble-400 tracking-wider uppercase block mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-500" />
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                placeholder="Min 8 characters"
                className="w-full bg-white/5 border border-marble-400/20 rounded-lg pl-11 pr-12 py-3 text-marble-50 font-body placeholder:text-marble-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-marble-500 hover:text-marble-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-heading text-marble-400 tracking-wider uppercase block mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-500" />
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => update("confirmPassword", e.target.value)}
                placeholder="Confirm your password"
                className="w-full bg-white/5 border border-marble-400/20 rounded-lg pl-11 pr-4 py-3 text-marble-50 font-body placeholder:text-marble-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
              />
            </div>
          </div>

          <Button variant="gold" size="lg" className="w-full" type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating Account...
              </>
            ) : (
              <>
                Create Royal Account
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-6 text-marble-500 font-body text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-gold-400 font-heading hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
