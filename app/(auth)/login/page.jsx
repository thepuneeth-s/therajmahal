"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="max-w-md mx-auto px-4">
      <div className="bg-white/5 backdrop-blur-xl border border-gold-400/20 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
              🏰
            </div>
          </Link>
          <h1 className="font-display text-2xl text-gold-400 tracking-wider mb-1">
            Welcome Back
          </h1>
          <p className="font-body text-marble-400 text-sm">
            Sign in to your royal account
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label className="text-xs font-heading text-marble-400 tracking-wider uppercase block mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-marble-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-marble-400 text-gold-400 focus:ring-gold-400" />
              <span className="text-marble-400 text-xs font-body">Remember me</span>
            </label>
            <Link href="/forgot-password" className="text-gold-400 text-xs font-heading hover:underline">
              Forgot Password?
            </Link>
          </div>

          <Button variant="gold" size="lg" className="w-full" type="submit">
            Sign In
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-marble-600/30" />
          <span className="text-marble-500 text-xs font-heading">OR</span>
          <div className="flex-1 h-px bg-marble-600/30" />
        </div>

        {/* Google Login */}
        <button className="w-full bg-white/5 border border-marble-400/20 rounded-lg py-3 text-marble-200 font-heading text-sm tracking-wider hover:bg-white/10 transition-all flex items-center justify-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        {/* Register Link */}
        <p className="text-center mt-6 text-marble-500 font-body text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-gold-400 font-heading hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
