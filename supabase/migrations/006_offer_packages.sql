ALTER TABLE public.offers
  ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'romance',
  ADD COLUMN IF NOT EXISTS original_price NUMERIC(10, 2),
  ADD COLUMN IF NOT EXISTS package_price NUMERIC(10, 2),
  ADD COLUMN IF NOT EXISTS discount_label TEXT,
  ADD COLUMN IF NOT EXISTS duration TEXT,
  ADD COLUMN IF NOT EXISTS tag TEXT,
  ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS requires_quote BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS offers_active_category_sort_idx
  ON public.offers (is_active, category, sort_order);
