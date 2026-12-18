import { create } from "zustand";
import { supabaseBrowser as supabase } from "@/lib/supabase-browser";
import { getSession, signIn, signOut } from "next-auth/react";

const authProvider = process.env.NEXT_PUBLIC_AUTH_PROVIDER || "supabase";

async function loadProfile(userId) {
  const response = await fetch(`/api/profile?userId=${encodeURIComponent(userId)}`);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Failed to load profile");
  return result;
}

async function loadNextAuthUser() {
  const session = await getSession();
  if (!session?.user?.id) return null;
  const profile = await loadProfile(session.user.id);
  return { session, user: session.user, profile };
}

const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  session: null,
  loading: true,
  error: null,

  // Initialize auth state
  initialize: async () => {
    try {
      if (authProvider === "nextauth") {
        const auth = await loadNextAuthUser();
        set(auth
          ? { ...auth, loading: false }
          : { user: null, profile: null, session: null, loading: false });
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();

        set({ user: session.user, session, profile, loading: false });
      } else {
        set({ loading: false });
      }
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Listen to auth changes
  listenToAuthChanges: () => {
    if (authProvider === "nextauth") return { unsubscribe() {} };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === "SIGNED_IN" && session) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", session.user.id)
            .single();

          set({ user: session.user, session, profile });
        } else if (event === "SIGNED_OUT") {
          set({ user: null, session: null, profile: null });
        }
      }
    );
    return subscription;
  },

  // Login
  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      if (authProvider === "nextauth") {
        const result = await signIn("credentials", { email, password, redirect: false });
        if (!result || result.error) throw new Error("Invalid email or password");
        const auth = await loadNextAuthUser();
        if (!auth) throw new Error("Unable to establish an authenticated session");
        if (auth.profile?.role === "admin") {
          await signOut({ redirect: false });
          set({ user: null, session: null, profile: null, loading: false });
          return { success: true, requiresOTP: true, email };
        }
        set({ ...auth, loading: false });
        return { success: true };
      }

      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();

      // If admin, require OTP verification — sign out first so
      // middleware doesn't redirect /login → /dashboard mid-OTP flow
      if (profile?.role === "admin") {
        await supabase.auth.signOut();
        set({ user: null, session: null, profile: null, loading: false });
        return { success: true, requiresOTP: true, email };
      }

      set({ user: data.user, session: data.session, profile, loading: false });
      return { success: true };
    } catch (error) {
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Admin login — Step 1: Send OTP after password verification
  adminSendOTP: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/auth/admin-otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to send OTP");

      set({ loading: false });
      return { success: true, message: data.message };
    } catch (error) {
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Admin login — Step 2: Verify OTP
  adminVerifyOTP: async (email, otp, password) => {
    set({ loading: true, error: null });
    try {
      console.log("[Admin OTP] Step 1: Verifying OTP code...");
      const res = await fetch("/api/auth/admin-otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "OTP verification failed");
      console.log("[Admin OTP] Step 2: OTP verified! Creating browser session...");

      if (authProvider === "nextauth") {
        const authResult = await signIn("credentials", { email, password, redirect: false });
        if (!authResult || authResult.error) throw new Error("Session creation failed. Please try again.");
        const auth = await loadNextAuthUser();
        if (!auth || auth.profile?.role !== "admin") {
          await signOut({ redirect: false });
          throw new Error("This account does not have admin privileges");
        }
        set({ ...auth, loading: false });
        return { success: true, user: auth.user, profile: auth.profile };
      }

      // OTP verified — now create a real Supabase session in the browser
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        console.error("[Admin OTP] Step 2 FAILED:", authError.message);
        throw new Error("Session creation failed. Please try again.");
      }
      console.log("[Admin OTP] Step 3: Session created!", authData.user?.id);

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

      console.log("[Admin OTP] Step 4: Profile loaded, role =", profile?.role);

      set({
        user: authData.user,
        session: authData.session,
        profile,
        loading: false,
      });

      console.log("[Admin OTP] SUCCESS — ready to redirect to /admin");
      return { success: true, user: authData.user, profile };
    } catch (error) {
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Register
  register: async (email, password, metadata) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: metadata },
      });
      if (error) throw error;
      set({ loading: false });
      return { success: true, user: data.user };
    } catch (error) {
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Login with Google
  loginWithGoogle: async () => {
    if (authProvider === "nextauth") {
      const error = "Google sign-in is not configured for the selected NextAuth provider";
      set({ error });
      return { success: false, error };
    }
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/dashboard` },
      });
      if (error) throw error;
      return { success: true };
    } catch (error) {
      set({ error: error.message });
      return { success: false, error: error.message };
    }
  },

  // Logout
  logout: async () => {
    const mfaResponse = await fetch("/api/auth/admin-otp/session", { method: "DELETE" });
    if (!mfaResponse.ok) throw new Error("Unable to clear the admin verification session");
    if (authProvider === "nextauth") {
      const result = await signOut({ redirect: false });
      if (result?.error) throw new Error(result.error);
      set({ user: null, session: null, profile: null });
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    set({ user: null, session: null, profile: null });
  },

  // Update profile
  updateProfile: async (updates) => {
    const { user } = get();
    if (!user) return { success: false, error: "Not authenticated" };

    try {
      if (authProvider === "nextauth") {
        const response = await fetch("/api/profile", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
        const profile = await response.json();
        if (!response.ok) throw new Error(profile.error || "Failed to update profile");
        set({ profile });
        return { success: true };
      }

      const { data, error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", user.id)
        .select()
        .single();

      if (error) throw error;
      set({ profile: data });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Reset password
  resetPassword: async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
