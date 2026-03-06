"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoModal, useLogoModal } from "@/components/ui/LogoModal";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const logoModal = useLogoModal();

  return (
    <div className="max-w-md mx-auto px-4">
      <div className="bg-white/5 backdrop-blur-xl border border-gold-400/20 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <button onClick={logoModal.open} className="inline-block cursor-pointer">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 shadow-lg hover:scale-110 transition-transform">
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={64} height={64} className="w-full h-full object-cover" />
            </div>
          </button>
          <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />
          <h1 className="font-display text-2xl text-gold-400 tracking-wider mb-1">
            {sent ? "Check Your Email" : "Reset Password"}
          </h1>
          <p className="font-body text-marble-400 text-sm">
            {sent
              ? "We've sent a password reset link to your email"
              : "Enter your email to receive a reset link"}
          </p>
        </div>

        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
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
            <Button variant="gold" size="lg" className="w-full" type="submit">
              Send Reset Link
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-gold-400" />
            </div>
            <p className="text-marble-400 font-body text-sm mb-6">
              If an account exists for <strong className="text-marble-200">{email}</strong>,
              you will receive a password reset link shortly.
            </p>
          </div>
        )}

        <div className="text-center mt-6">
          <Link href="/login" className="text-gold-400 text-sm font-heading hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
