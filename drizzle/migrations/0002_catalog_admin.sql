CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- The first account to register becomes the site administrator; later accounts get no role.
CREATE OR REPLACE FUNCTION public.assign_first_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict do nothing;
  end if;
  return new;
end $$;
REVOKE EXECUTE ON FUNCTION public.assign_first_admin() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created_assign_first_admin
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_first_admin();

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  short text NOT NULL DEFAULT '',
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  series jsonb NOT NULL DEFAULT '[]'::jsonb,
  specs jsonb NOT NULL DEFAULT '[]'::jsonb,
  applications jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  model text,
  description text NOT NULL DEFAULT '',
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  specs jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_order_idx ON public.products (category_id, sort_order, created_at DESC);
CREATE INDEX products_model_idx ON public.products (model);

GRANT SELECT ON public.categories, public.products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categories, public.products TO authenticated;
GRANT ALL ON public.categories, public.products TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read categories" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add categories" ON public.categories FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit categories" ON public.categories FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete categories" ON public.categories FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Anyone can read products" ON public.products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add products" ON public.products FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit products" ON public.products FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete products" ON public.products FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Admins can list product images" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can upload product images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can replace product images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete product images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.categories (slug, name, short, tagline, description, image_url, image_alt, features, series, specs, applications, sort_order) VALUES
  ('entry-doors', 'Entry Doors', 'Security and villa entrance doors', 'The first impression of every home', 'Single, double and pivot entrance doors in cast aluminium, stainless steel and steel-wood construction. Built to order in your opening size, finish and hardware.', '/__l5e/assets-v1/116166d1-785c-45b7-beb8-100e6b2104dc/entry-doors.jpg', 'Dark bronze double-leaf entrance door with brass pull handles in a limestone wall', $j$[{"title":"Layered security","text":"Reinforced leaf, multi-point lock and concealed hinges, with optional smart lock."},{"title":"Weather sealed","text":"Insulated core and perimeter gaskets keep out heat, cold, dust and noise."},{"title":"Made to size","text":"Single leaf, leaf-and-a-half, double leaf or pivot, sized to your opening."},{"title":"Lasting finishes","text":"Powder coat, fluorocarbon paint, wood grain and copper-effect finishes."}]$j$::jsonb, $j$[{"name":"Cast aluminium doors","text":"Sculpted panels with deep relief for classic villa entrances."},{"name":"Pivot doors","text":"Oversized flush leaves on a floor pivot for modern facades."},{"name":"Steel security doors","text":"Practical armored doors for apartments and housing projects."},{"name":"Glazed entrance doors","text":"Aluminium frames with laminated glass and side lights."}]$j$::jsonb, $j$[{"label":"Materials","value":"Cast aluminium, stainless steel, galvanized steel, steel-wood"},{"label":"Opening types","value":"Single, leaf-and-a-half, double, pivot"},{"label":"Core","value":"Honeycomb, polyurethane foam or mineral wool"},{"label":"Hardware","value":"Mechanical, fingerprint or face-recognition lock"},{"label":"Size","value":"Made to order"}]$j$::jsonb, $j$["Villas","Apartments","Housing developments","Hotels"]$j$::jsonb, 1),
  ('interior-doors', 'Interior Doors', 'Wood, flush and glass room doors', 'Quiet doors that complete a room', 'Bedroom, bathroom and study doors in solid wood composite, veneer, lacquer and aluminium-glass, supplied with frame, architrave and hardware as a complete set.', '/__l5e/assets-v1/c8bd05b6-00be-4d64-afdd-6b404d5882a8/interior-doors.jpg', 'Flush walnut interior door with a concealed frame in a bright hallway', $j$[{"title":"Complete door sets","text":"Leaf, frame, architrave, hinges, lock and stopper packed together per opening."},{"title":"Concealed frames","text":"Frameless flush options that sit level with the wall."},{"title":"Sound comfort","text":"Solid cores and drop seals for bedrooms and offices."},{"title":"Matching joinery","text":"Wall panels, skirting and wardrobes in the same finish."}]$j$::jsonb, $j$[{"name":"Flush veneer doors","text":"Natural walnut, oak and ash veneers on a stable engineered core."},{"name":"Lacquered doors","text":"Smooth painted doors in any colour from the chart."},{"name":"Aluminium-glass doors","text":"Slim framed glass doors for kitchens and bathrooms."},{"name":"Sliding and pocket doors","text":"Space-saving systems with soft-close tracks."}]$j$::jsonb, $j$[{"label":"Leaf materials","value":"Engineered wood, solid wood composite, WPC, aluminium-glass"},{"label":"Surfaces","value":"Veneer, lacquer, melamine, PVC film"},{"label":"Opening types","value":"Hinged, sliding, pocket, barn"},{"label":"Frame","value":"Standard, adjustable or concealed"},{"label":"Size","value":"Made to order"}]$j$::jsonb, $j$["Homes","Apartments","Hotels","Offices"]$j$::jsonb, 2),
  ('aluminum-windows', 'Aluminium Windows', 'Thermal-break windows and sliding doors', 'More light, less heat and noise', 'Thermal-break aluminium casement, sliding, tilt-and-turn and folding systems with insulated glazing, fabricated to your drawings and window schedule.', '/__l5e/assets-v1/b2914e3b-c35f-4cce-af85-27ea63d51ba0/aluminum-windows.jpg', 'Floor-to-ceiling black aluminium windows opening onto a garden', $j$[{"title":"Thermal-break profiles","text":"Insulating strips between inner and outer profiles reduce heat transfer."},{"title":"Insulated glazing","text":"Double or triple glass with Low-E, laminated and tempered options."},{"title":"Slim sightlines","text":"Narrow frames for large openings and uninterrupted views."},{"title":"Fabricated to schedule","text":"Each unit is made and labelled to your window schedule."}]$j$::jsonb, $j$[{"name":"Casement windows","text":"Inward or outward opening with multi-point locking."},{"name":"Sliding windows and doors","text":"Two, three and four track systems, including lift-and-slide."},{"name":"Tilt-and-turn windows","text":"Two opening modes from a single handle."},{"name":"Folding doors","text":"Bi-fold panels that open a whole wall to the terrace."}]$j$::jsonb, $j$[{"label":"Profile","value":"6063-T5 aluminium, thermal-break or non-thermal"},{"label":"Glass","value":"Double or triple glazed, Low-E, laminated, tempered"},{"label":"Surface","value":"Powder coating, anodizing, fluorocarbon, wood grain"},{"label":"Accessories","value":"Fly screen, security mesh, integral blinds"},{"label":"Size","value":"Made to order"}]$j$::jsonb, $j$["Villas","Apartment towers","Commercial buildings","Renovations"]$j$::jsonb, 3),
  ('tiles', 'Tiles', 'Porcelain floor and wall tiles', 'Surfaces for every room, inside and out', 'Porcelain floor tiles, wall tiles and large-format slabs in marble, stone, cement and wood looks, with polished, matt and anti-slip surfaces.', '/__l5e/assets-v1/ac4610c0-ccae-4732-ab2f-cc9387f3a09e/tiles.jpg', 'Living room with large-format beige marble-look porcelain floor and feature wall', $j$[{"title":"Wide range of looks","text":"Marble, travertine, terrazzo, concrete and timber designs."},{"title":"Large formats","text":"Slabs for floors, feature walls, countertops and facades."},{"title":"Indoor and outdoor","text":"Matching anti-slip and thick paving versions for terraces."},{"title":"Project supply","text":"Consistent batches and protective packing for container loads."}]$j$::jsonb, $j$[{"name":"Polished porcelain","text":"Glossy marble-look floor tiles for living spaces and lobbies."},{"name":"Matt and rustic tiles","text":"Soft-touch stone and cement looks for calm interiors."},{"name":"Sintered stone slabs","text":"Thin large panels for walls, furniture and worktops."},{"name":"Outdoor pavers","text":"Thick anti-slip tiles for patios, pools and driveways."}]$j$::jsonb, $j$[{"label":"Body","value":"Full-body and glazed porcelain, ceramic wall tile"},{"label":"Common sizes","value":"600×600, 600×1200, 750×1500, 800×800, 1200×2400 mm and larger slabs"},{"label":"Surfaces","value":"Polished, matt, soft-polished, anti-slip"},{"label":"Use","value":"Floor, wall, countertop, exterior"},{"label":"Packing","value":"Cartons on pallets"}]$j$::jsonb, $j$["Living rooms","Bathrooms and kitchens","Lobbies","Terraces"]$j$::jsonb, 4),
  ('sunrooms', 'Sunrooms', 'Aluminium and glass garden rooms', 'A room that lives in the garden', 'Aluminium-framed sunrooms, conservatories and glass extensions designed around your site, with the structure, glazing, doors and shading supplied as one kit.', '/__l5e/assets-v1/00c18080-e541-4407-95da-7b80642ea6e2/sunrooms.jpg', 'Dark grey aluminium sunroom with a glass roof opening onto a garden terrace', $j$[{"title":"Designed for your site","text":"Lean-to, gable, flat and curved roofs drawn to your dimensions."},{"title":"Structural aluminium","text":"Heavy-section beams and columns sized for the span and local loads."},{"title":"Comfort glazing","text":"Insulated, laminated roof glass with shading and ventilation options."},{"title":"Kit for installation","text":"Numbered parts with assembly drawings for your local installer."}]$j$::jsonb, $j$[{"name":"Lean-to sunrooms","text":"Single-slope glass rooms attached to the house wall."},{"name":"Gable sunrooms","text":"Pitched roofs with a high ridge and generous headroom."},{"name":"Flat-roof glass rooms","text":"Minimal modern extensions with sliding or folding walls."},{"name":"Pergolas and louvered roofs","text":"Adjustable aluminium louvers for open-air terraces."}]$j$::jsonb, $j$[{"label":"Structure","value":"Aluminium alloy frame, optional steel reinforcement"},{"label":"Roof","value":"Insulated laminated glass, polycarbonate or insulated panels"},{"label":"Walls","value":"Sliding, folding or casement glazing"},{"label":"Options","value":"Electric skylights, roof blinds, drainage gutters, lighting"},{"label":"Size","value":"Designed to order"}]$j$::jsonb, $j$["Garden rooms","Rooftop terraces","Restaurants and cafés","Pool enclosures"]$j$::jsonb, 5);
