ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS razorpay_order_id TEXT,
  ADD COLUMN IF NOT EXISTS razorpay_payment_id TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS bookings_razorpay_order_id_unique
  ON public.bookings (razorpay_order_id)
  WHERE razorpay_order_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS bookings_razorpay_payment_id_unique
  ON public.bookings (razorpay_payment_id)
  WHERE razorpay_payment_id IS NOT NULL;
