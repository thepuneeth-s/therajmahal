CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS stripe_checkout_session_id TEXT,
  ADD COLUMN IF NOT EXISTS refund_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS sms_opt_in BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS sms_status TEXT NOT NULL DEFAULT 'not_requested'
    CHECK (sms_status IN ('not_requested', 'pending', 'sending', 'sent', 'failed')),
  ADD COLUMN IF NOT EXISTS sms_attempts INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS sms_updated_at TIMESTAMPTZ;
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS email_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (email_status IN ('not_requested', 'pending', 'sending', 'sent', 'failed')),
  ADD COLUMN IF NOT EXISTS email_attempts INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS email_updated_at TIMESTAMPTZ;

ALTER TABLE public.bookings
  DROP CONSTRAINT IF EXISTS bookings_payment_status_check;
ALTER TABLE public.bookings
  ADD CONSTRAINT bookings_payment_status_check
  CHECK (payment_status IN ('pending', 'paid', 'partially_refunded', 'refunded', 'failed'));

ALTER TABLE public.bookings
  ADD CONSTRAINT bookings_no_overlapping_active_stays
  EXCLUDE USING gist (
    room_id WITH =,
    daterange(check_in, check_out, '[)') WITH &&
  )
  WHERE (status IN ('pending', 'confirmed', 'checked-in'));

CREATE OR REPLACE FUNCTION public.claim_booking_confirmation_sms(booking_id_input UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  claimed BOOLEAN;
BEGIN
  UPDATE public.bookings
  SET sms_status = 'sending',
      sms_attempts = sms_attempts + 1,
      sms_updated_at = NOW()
  WHERE id = booking_id_input
    AND sms_opt_in = true
    AND sms_attempts < 5
    AND (
      sms_status IN ('pending', 'failed')
      OR (sms_status = 'sending' AND sms_updated_at < NOW() - INTERVAL '5 minutes')
    );
  claimed := FOUND;
  RETURN claimed;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_booking_confirmation_sms(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_booking_confirmation_sms(UUID) TO service_role;

CREATE OR REPLACE FUNCTION public.claim_booking_confirmation_email(booking_id_input UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  claimed BOOLEAN;
BEGIN
  UPDATE public.bookings
  SET email_status = 'sending',
      email_attempts = email_attempts + 1,
      email_updated_at = NOW()
  WHERE id = booking_id_input
    AND email_attempts < 5
    AND (
      email_status IN ('pending', 'failed')
      OR (email_status = 'sending' AND email_updated_at < NOW() - INTERVAL '5 minutes')
    );
  claimed := FOUND;
  RETURN claimed;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_booking_confirmation_email(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_booking_confirmation_email(UUID) TO service_role;
