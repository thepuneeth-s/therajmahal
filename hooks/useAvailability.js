"use client";

import { useState, useCallback } from "react";

export function useAvailability() {
  const [available, setAvailable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkAvailability = useCallback(async (roomId, checkIn, checkOut) => {
    if (!roomId || !checkIn || !checkOut) return;

    setLoading(true);
    setError(null);
    setAvailable(null);

    try {
      const params = new URLSearchParams({ checkIn, checkOut });
      const res = await fetch(`/api/rooms/${roomId}/availability?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to check availability");

      setAvailable(data.available);
      return data.available;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setAvailable(null);
    setError(null);
  }, []);

  return { available, loading, error, checkAvailability, reset };
}
