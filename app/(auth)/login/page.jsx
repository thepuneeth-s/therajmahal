"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, ArrowRight, ShieldCheck, KeyRound, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoModal, useLogoModal } from "@/components/ui/LogoModal";
import { useAuth } from "@/hooks/useAuth";

const ADMIN_EMAIL = "thekingsmanprithish@gmail.com";

export default function LoginPage() {
  const router = useRouter();
  const { login, adminSendOTP, adminVerifyOTP, loading, error, clearError } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const logoModal = useLogoModal();

  // OTP State
  const [step, setStep] = useState("credentials"); // "credentials" | "otp" | "success"
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpTimer, setOtpTimer] = useState(0);
  const [otpMessage, setOtpMessage] = useState("");
  const otpRefs = useRef([]);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (otpTimer <= 0) return;
    const interval = setInterval(() => setOtpTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [otpTimer]);

  // Auto-focus first OTP input when entering OTP step
  useEffect(() => {
    if (step === "otp" && otpRefs.current[0]) {
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }
  }, [step]);

  const isAdminEmail = email.toLowerCase().trim() === ADMIN_EMAIL;

  // Handle credential form submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setFormError("");
    clearError?.();

    if (!email || !password) {
      setFormError("Please enter both email and password.");
      return;
    }

    setFormLoading(true);

    if (isAdminEmail) {
      // Admin flow: verify password → send OTP
      const result = await adminSendOTP(email.trim(), password);
      setFormLoading(false);

      if (result.success) {
        setStep("otp");
        setOtpTimer(300); // 5 minutes
        setOtpMessage("A 6-digit OTP has been sent to your email.");
      } else {
        setFormError(result.error || "Invalid credentials.");
      }
    } else {
      // Normal guest login
      const result = await login(email.trim(), password);
      setFormLoading(false);

      if (result.success) {
        if (result.requiresOTP) {
          // If somehow another admin email triggers OTP
          const otpResult = await adminSendOTP(email.trim(), password);
          if (otpResult.success) {
            setStep("otp");
            setOtpTimer(300);
            setOtpMessage("A 6-digit OTP has been sent to your email.");
          }
        } else {
          router.push("/dashboard");
        }
      } else {
        setFormError(result.error || "Invalid email or password.");
      }
    }
  };

  // Handle OTP input change   
  const handleOtpChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, "").slice(0, 6).split("");
      const newOtp = [...otp];
      digits.forEach((d, i) => {
        if (index + i < 6) newOtp[index + i] = d;
      });
      setOtp(newOtp);
      const nextIndex = Math.min(index + digits.length, 5);
      otpRefs.current[nextIndex]?.focus();
      return;
    }

    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Handle OTP verification
  const handleVerifyOTP = async (e) => {
    e?.preventDefault();
    setFormError("");

    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      setFormError("Please enter the complete 6-digit OTP.");
      return;
    }

    setFormLoading(true);
    const result = await adminVerifyOTP(email.trim(), otpCode, password);
    setFormLoading(false);

    if (result.success) {
      setStep("success");
      console.log("[Admin Login] OTP verified! Redirecting to /admin in 1.5s...");
      // Use hard redirect to ensure cookies are sent with the new request
      setTimeout(() => {
        console.log("[Admin Login] Redirecting NOW...");
        window.location.href = "/admin";
      }, 1500);
    } else {
      setFormError(result.error || "Invalid OTP. Please try again.");
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    }
  };

  // Auto-submit when all 6 digits entered
  useEffect(() => {
    if (step === "otp" && otp.every((d) => d !== "")) {
      handleVerifyOTP();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp, step]);

  // Resend OTP
  const handleResendOTP = async () => {
    if (otpTimer > 240) return; // Prevent spam (must wait at least 60s)
    setFormError("");
    setFormLoading(true);
    const result = await adminSendOTP(email.trim(), password);
    setFormLoading(false);

    if (result.success) {
      setOtp(["", "", "", "", "", ""]);
      setOtpTimer(300);
      setOtpMessage("A new OTP has been sent to your email.");
      otpRefs.current[0]?.focus();
    } else {
      setFormError(result.error || "Failed to resend OTP.");
    }
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="max-w-md mx-auto px-4">
      <div className="bg-white/5 backdrop-blur-xl border border-gold-400/20 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <button onClick={logoModal.open} className="inline-block cursor-pointer">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 shadow-lg hover:scale-110 transition-transform">
              <Image src="/rajmahal-logo.png" alt="The Rajmahal Grand" width={64} height={64} className="w-full h-full object-cover" />
            </div>
          </button>
          <LogoModal isOpen={logoModal.isOpen} onClose={logoModal.close} />

          {step === "credentials" && (
            <>
              <h1 className="font-display text-2xl text-gold-400 tracking-wider mb-1">
                Welcome Back
              </h1>
              <p className="font-body text-marble-400 text-sm">
                Sign in to your royal account
              </p>
            </>
          )}

          {step === "otp" && (
            <>
              <h1 className="font-display text-2xl text-gold-400 tracking-wider mb-1">
                Admin Verification
              </h1>
              <p className="font-body text-marble-400 text-sm">
                Enter the OTP sent to your email
              </p>
            </>
          )}

          {step === "success" && (
            <>
              <h1 className="font-display text-2xl text-gold-400 tracking-wider mb-1">
                Access Granted
              </h1>
              <p className="font-body text-marble-400 text-sm">
                Redirecting to admin panel...
              </p>
            </>
          )}
        </div>

        {/* Error Message */}
        {(formError || error) && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-5 text-red-400 text-sm font-body text-center">
            {formError || error}
          </div>
        )}

        {/* ─── Step 1: Credentials ─── */}
        {step === "credentials" && (
          <>
            <form onSubmit={handleLogin} className="space-y-5">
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

              {/* Admin badge indicator */}
              {isAdminEmail && email.length > 0 && (
                <div className="flex items-center gap-2 bg-gold-400/10 border border-gold-400/30 rounded-lg px-4 py-2.5">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span className="text-gold-400 text-xs font-heading tracking-wider">
                    ADMIN LOGIN — OTP verification required
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-marble-400 text-gold-400 focus:ring-gold-400" />
                  <span className="text-marble-400 text-xs font-body">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-gold-400 text-xs font-heading hover:underline">
                  Forgot Password?
                </Link>
              </div>

              <Button variant="gold" size="lg" className="w-full" type="submit" disabled={formLoading}>
                {formLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-midnight-950/30 border-t-midnight-950 rounded-full animate-spin" />
                    {isAdminEmail ? "Verifying & Sending OTP..." : "Signing In..."}
                  </span>
                ) : (
                  <>
                    {isAdminEmail ? "Verify & Send OTP" : "Sign In"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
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
          </>
        )}

        {/* ─── Step 2: OTP Verification ─── */}
        {step === "otp" && (
          <div className="space-y-6">
            {/* Success message */}
            {otpMessage && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-3 text-green-400 text-sm font-body text-center">
                {otpMessage}
              </div>
            )}

            {/* OTP sent to info */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-marble-400/20 rounded-full px-4 py-2 mb-4">
                <KeyRound className="w-4 h-4 text-gold-400" />
                <span className="text-marble-300 text-xs font-body">{email}</span>
              </div>
            </div>

            {/* OTP Input Boxes */}
            <form onSubmit={handleVerifyOTP}>
              <div className="flex justify-center gap-3 mb-6">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (otpRefs.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    onPaste={(e) => {
                      e.preventDefault();
                      const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
                      handleOtpChange(0, paste);
                    }}
                    className="w-12 h-14 text-center text-xl font-heading font-bold bg-white/5 border-2 border-marble-400/30 rounded-lg text-gold-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
                  />
                ))}
              </div>

              {/* Timer */}
              <div className="text-center mb-4">
                {otpTimer > 0 ? (
                  <p className="text-marble-400 text-xs font-body">
                    Code expires in{" "}
                    <span className="text-gold-400 font-heading font-semibold">
                      {formatTime(otpTimer)}
                    </span>
                  </p>
                ) : (
                  <p className="text-red-400 text-xs font-body">
                    OTP expired. Please request a new one.
                  </p>
                )}
              </div>

              {/* Verify Button */}
              <Button
                variant="gold"
                size="lg"
                className="w-full"
                type="submit"
                disabled={formLoading || otp.join("").length !== 6}
              >
                {formLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-midnight-950/30 border-t-midnight-950 rounded-full animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 mr-2" />
                    Verify OTP
                  </>
                )}
              </Button>
            </form>

            {/* Resend & Back */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setStep("credentials");
                  setOtp(["", "", "", "", "", ""]);
                  setFormError("");
                  setOtpMessage("");
                }}
                className="text-marble-400 text-xs font-heading hover:text-marble-200 transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3 h-3" />
                Back to login
              </button>

              <button
                onClick={handleResendOTP}
                disabled={otpTimer > 240 || formLoading}
                className={`text-xs font-heading transition-colors ${
                  otpTimer > 240 || formLoading
                    ? "text-marble-600 cursor-not-allowed"
                    : "text-gold-400 hover:text-gold-300"
                }`}
              >
                {otpTimer > 240
                  ? `Resend in ${formatTime(otpTimer - 240)}`
                  : "Resend OTP"}
              </button>
            </div>
          </div>
        )}

        {/* ─── Step 3: Success ─── */}
        {step === "success" && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            </div>
            <h2 className="font-heading text-lg text-marble-100 mb-2">
              Identity Verified
            </h2>
            <p className="text-marble-400 text-sm font-body mb-4">
              Welcome back, Admin. Redirecting to the admin panel...
            </p>
            <div className="w-8 h-8 border-2 border-gold-400/30 border-t-gold-400 rounded-full animate-spin mx-auto" />
          </div>
        )}
      </div>
    </div>
  );
}
