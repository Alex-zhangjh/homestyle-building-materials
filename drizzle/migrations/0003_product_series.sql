ALTER TABLE public.products ADD COLUMN series text NOT NULL DEFAULT '';
CREATE INDEX products_category_series_idx ON public.products (category_id, series);

CREATE VIEW public.product_series WITH (security_invoker = on) AS
  SELECT category_id, series, count(*)::int AS product_count, min(sort_order) AS first_order
  FROM public.products
  GROUP BY category_id, series;
GRANT SELECT ON public.product_series TO anon, authenticated;
GRANT ALL ON public.product_series TO service_role;