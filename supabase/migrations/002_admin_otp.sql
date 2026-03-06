-- ============================================
-- Admin OTP Verification Table
-- ============================================

CREATE TABLE IF NOT EXISTS public.admin_otp (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  otp_code TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  verified BOOLEAN DEFAULT false,
  attempts INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast lookup
CREATE INDEX idx_admin_otp_email ON public.admin_otp(email, verified);

-- Auto-cleanup expired OTPs (older than 1 hour)
CREATE OR REPLACE FUNCTION cleanup_expired_otps()
RETURNS void AS $$
BEGIN
  DELETE FROM public.admin_otp WHERE expires_at < NOW() - INTERVAL '1 hour';
END;
$$ LANGUAGE plpgsql;

-- Ensure the admin user exists in profiles with role = 'admin'
-- (This runs after the admin user is created via Supabase Auth)
-- INSERT INTO public.profiles (id, email, full_name, role, loyalty_tier, loyalty_points)
-- VALUES ('<admin-auth-uuid>', 'thekingsmanprithish@gmail.com', 'Prithish - Admin', 'admin', 'Platinum', 0)
-- ON CONFLICT (id) DO UPDATE SET role = 'admin';
