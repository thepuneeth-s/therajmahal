"use client";

import { useState, useEffect, useCallback } from "react";
import { useRealtime } from "@/hooks/useRealtime";

export function useAdminStats() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    totalGuests: 0,
    occupancyRate: 0,
    recentBookings: [],
    roomStats: [],
    monthlyRevenue: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch stats");
      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Real-time updates when bookings change
  useRealtime("bookings", {
    onInsert: () => fetchStats(),
    onUpdate: () => fetchStats(),
    onDelete: () => fetchStats(),
  });

  return { stats, loading, error, refetch: fetchStats };
}
