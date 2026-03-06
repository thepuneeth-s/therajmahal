import { create } from "zustand";
import { supabaseBrowser as supabase } from "@/lib/supabase-browser";

const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  session: null,
  loading: true,
  error: null,

  // Initialize auth state
  initialize: async () => {
    try {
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
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/dashboard` },
      });
      if (error) throw error;
    } catch (error) {
      set({ error: error.message });
    }
  },

  // Logout
  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null, profile: null });
  },

  // Update profile
  updateProfile: async (updates) => {
    const { user } = get();
    if (!user) return { success: false, error: "Not authenticated" };

    try {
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
