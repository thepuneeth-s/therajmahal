import { create } from "zustand";

const useBookingStore = create((set, get) => ({
  // Booking flow state
  step: 1,
  roomId: null,
  roomName: "",
  roomPrice: 0,
  checkIn: null,
  checkOut: null,
  guests: 1,
  guestDetails: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  },
  extras: [],
  totalAmount: 0,
  bookingRef: null,

  // Actions
  setStep: (step) => set({ step }),
  nextStep: () => set((state) => ({ step: Math.min(state.step + 1, 4) })),
  prevStep: () => set((state) => ({ step: Math.max(state.step - 1, 1) })),

  setRoom: (roomId, roomName, roomPrice) => set({ roomId, roomName, roomPrice }),
  setDates: (checkIn, checkOut) => set({ checkIn, checkOut }),
  setGuests: (guests) => set({ guests }),
  setGuestDetails: (details) =>
    set((state) => ({ guestDetails: { ...state.guestDetails, ...details } })),

  toggleExtra: (extra) =>
    set((state) => {
      const exists = state.extras.find((e) => e.id === extra.id);
      return {
        extras: exists
          ? state.extras.filter((e) => e.id !== extra.id)
          : [...state.extras, extra],
      };
    }),

  calculateTotal: () => {
    const state = get();
    if (!state.checkIn || !state.checkOut || !state.roomPrice) return;

    const nights = Math.ceil(
      (new Date(state.checkOut) - new Date(state.checkIn)) / (1000 * 60 * 60 * 24)
    );
    const roomTotal = state.roomPrice * nights;
    const extrasTotal = state.extras.reduce((sum, e) => sum + e.price, 0);
    const subtotal = roomTotal + extrasTotal;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + tax;

    set({ totalAmount: total });
    return { nights, roomTotal, extrasTotal, subtotal, tax, total };
  },

  setBookingRef: (ref) => set({ bookingRef: ref }),

  reset: () =>
    set({
      step: 1,
      roomId: null,
      roomName: "",
      roomPrice: 0,
      checkIn: null,
      checkOut: null,
      guests: 1,
      guestDetails: { firstName: "", lastName: "", email: "", phone: "", specialRequests: "" },
      extras: [],
      totalAmount: 0,
      bookingRef: null,
    }),
}));

export default useBookingStore;
