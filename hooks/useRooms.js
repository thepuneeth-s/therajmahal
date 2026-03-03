"use client";

import { useState, useEffect, useCallback } from "react";
import useFilterStore from "@/stores/filterStore";

export function useRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const filters = useFilterStore();

  const fetchRooms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.roomType && filters.roomType !== "all") {
        params.set("type", filters.roomType);
      }
      if (filters.priceRange[0] > 0) params.set("minPrice", filters.priceRange[0]);
      if (filters.priceRange[1] < 50000) params.set("maxPrice", filters.priceRange[1]);
      if (filters.checkIn) params.set("checkIn", filters.checkIn);
      if (filters.checkOut) params.set("checkOut", filters.checkOut);

      const res = await fetch(`/api/rooms?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch rooms");

      let sorted = [...data];
      switch (filters.sortBy) {
        case "price-asc":
          sorted.sort((a, b) => a.base_price - b.base_price);
          break;
        case "price-desc":
          sorted.sort((a, b) => b.base_price - a.base_price);
          break;
        case "name-asc":
          sorted.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "capacity":
          sorted.sort((a, b) => b.capacity - a.capacity);
          break;
      }

      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        sorted = sorted.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.description?.toLowerCase().includes(q)
        );
      }

      setRooms(sorted);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters.roomType, filters.priceRange, filters.checkIn, filters.checkOut, filters.sortBy, filters.searchQuery]);

  const fetchRoom = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/rooms/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Room not found");
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  return { rooms, loading, error, fetchRooms, fetchRoom, filters };
}
