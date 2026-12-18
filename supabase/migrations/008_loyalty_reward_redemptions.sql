CREATE OR REPLACE FUNCTION public.redeem_loyalty_points(
  p_user_id UUID,
  p_points INTEGER,
  p_description TEXT
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  points_remaining INTEGER;
BEGIN
  IF p_points <= 0 OR p_points > 100000 OR p_description IS NULL OR length(p_description) > 200 THEN
    RAISE EXCEPTION 'Invalid loyalty redemption';
  END IF;

  UPDATE public.profiles
  SET loyalty_points = loyalty_points - p_points
  WHERE id = p_user_id AND loyalty_points >= p_points
  RETURNING loyalty_points INTO points_remaining;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  INSERT INTO public.loyalty_transactions (user_id, type, points, description)
  VALUES (p_user_id, 'redeemed', -p_points, p_description);

  RETURN points_remaining;
END;
$$;

REVOKE ALL ON FUNCTION public.redeem_loyalty_points(UUID, INTEGER, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.redeem_loyalty_points(UUID, INTEGER, TEXT) TO service_role;