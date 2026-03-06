"use client";

import { useEffect } from "react";
import useAuthStore from "@/stores/authStore";

export function useAuth() {
  const store = useAuthStore();

  useEffect(() => {
    store.initialize();
    const subscription = store.listenToAuthChanges();
    return () => subscription?.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    user: store.user,
    profile: store.profile,
    session: store.session,
    loading: store.loading,
    error: store.error,
    isAuthenticated: !!store.user,
    isAdmin: store.profile?.role === "admin",
    login: store.login,
    adminSendOTP: store.adminSendOTP,
    adminVerifyOTP: store.adminVerifyOTP,
    register: store.register,
    loginWithGoogle: store.loginWithGoogle,
    logout: store.logout,
    updateProfile: store.updateProfile,
    resetPassword: store.resetPassword,
    clearError: store.clearError,
  };
}
