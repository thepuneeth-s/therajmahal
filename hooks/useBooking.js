"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import useBookingStore from "@/stores/bookingStore";
import useNotificationStore from "@/stores/notificationStore";

export function useBooking() {
  const router = useRouter();
  const store = useBookingStore();
  const addToast = useNotificationStore((s) => s.addToast);

  const startBooking = useCallback(
    (roomId, roomName, roomPrice) => {
      store.reset();
      store.setRoom(roomId, roomName, roomPrice);
      router.push("/booking");
    },
    [store, router]
  );

  const submitBooking = useCallback(
    async (paymentIntentId) => {
      try {
        const breakdown = store.calculateTotal();
        const payload = {
          room_id: store.roomId,
          check_in: store.checkIn,
          check_out: store.checkOut,
          guests: store.guests,
          guest_name: `${store.guestDetails.firstName} ${store.guestDetails.lastName}`,
          guest_email: store.guestDetails.email,
          guest_phone: store.guestDetails.phone,
          special_requests: store.guestDetails.specialRequests,
          extras: store.extras.map((e) => e.id),
          total_amount: breakdown.total,
          payment_intent_id: paymentIntentId,
        };

        const res = await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Booking failed");

        store.setBookingRef(data.booking_ref);
        addToast({
          type: "success",
          title: "Booking Confirmed!",
          message: `Your booking reference is ${data.booking_ref}`,
        });

        router.push(`/booking/success?ref=${data.booking_ref}`);
        return { success: true, ref: data.booking_ref };
      } catch (error) {
        addToast({
          type: "error",
          title: "Booking Failed",
          message: error.message,
        });
        return { success: false, error: error.message };
      }
    },
    [store, addToast, router]
  );

  const cancelBooking = useCallback(
    async (bookingId) => {
      try {
        const res = await fetch(`/api/bookings/${bookingId}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Cancellation failed");

        addToast({
          type: "success",
          title: "Booking Cancelled",
          message: "Your booking has been cancelled successfully.",
        });
        return { success: true };
      } catch (error) {
        addToast({
          type: "error",
          title: "Cancellation Failed",
          message: error.message,
        });
        return { success: false, error: error.message };
      }
    },
    [addToast]
  );

  return {
    ...store,
    startBooking,
    submitBooking,
    cancelBooking,
  };
}
