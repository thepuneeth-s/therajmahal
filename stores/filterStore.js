import { create } from "zustand";

const useFilterStore = create((set) => ({
  // Room filters
  roomType: "all",
  priceRange: [0, 50000],
  capacity: null,
  amenities: [],
  sortBy: "price-asc",
  searchQuery: "",

  // Date filters
  checkIn: null,
  checkOut: null,

  // Actions
  setRoomType: (roomType) => set({ roomType }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setCapacity: (capacity) => set({ capacity }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setCheckIn: (checkIn) => set({ checkIn }),
  setCheckOut: (checkOut) => set({ checkOut }),

  toggleAmenity: (amenity) =>
    set((state) => ({
      amenities: state.amenities.includes(amenity)
        ? state.amenities.filter((a) => a !== amenity)
        : [...state.amenities, amenity],
    })),

  resetFilters: () =>
    set({
      roomType: "all",
      priceRange: [0, 50000],
      capacity: null,
      amenities: [],
      sortBy: "price-asc",
      searchQuery: "",
      checkIn: null,
      checkOut: null,
    }),
}));

export default useFilterStore;
