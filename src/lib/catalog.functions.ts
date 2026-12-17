import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { categories as fallbackCategories } from "@/data/site";
import {
  PAGE_SIZE,
  asFeatures,
  asSeries,
  asSpecs,
  asStringList,
  type CatalogCategory,
  type ProductDetail,
  type ProductList,
} from "./catalog";
import { publicSupabase } from "./catalog.server";

export const getCategories = createServerFn({ method: "GET" }).handler(
  async (): Promise<CatalogCategory[]> => {
    try {
      const { data, error } = await publicSupabase()
        .from("categories")
        .select("*")
        .order("sort_order")
        .order("name");
      if (error) throw error;
      return data.map((r) => ({
        id: r.id,
        sortOrder: r.sort_order,
        slug: r.slug,
        name: r.name,
        short: r.short,
        tagline: r.tagline,
        description: r.description,
        image: r.image_url,
        imageAlt: r.image_alt || r.name,
        features: asFeatures(r.features),
        series: asSeries(r.series),
        specs: asSpecs(r.specs),
        applications: asStringList(r.applications),
      }));
    } catch (error) {
      // Keep the site shell working if the catalogue cannot be read.
      console.error("getCategories failed", error);
      return fallbackCategories.map((c, i) => ({ ...c, id: "", sortOrder: i + 1 }));
    }
  },
);

export const listProducts = createServerFn({ method: "GET" })
  .inputValidator((d) =>
    z
      .object({
        categoryId: z.string().uuid(),
        series: z.string().max(200).optional(),
        page: z.number().int().min(1).max(10000),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<ProductList> => {
    const db = publicSupabase();
    const from = (data.page - 1) * PAGE_SIZE;
    let query = db
      .from("products")
      .select("id, slug, name, model, series, images", { count: "exact" })
      .eq("category_id", data.categoryId);
    if (data.series) query = query.eq("series", data.series);
    const [list, series] = await Promise.all([
      query
        .order("sort_order")
        .order("id")
        .range(from, from + PAGE_SIZE - 1),
      db
        .from("product_series")
        .select("series, product_count")
        .eq("category_id", data.categoryId)
        .order("first_order"),
    ]);
    if (list.error || series.error) {
      console.error("listProducts failed", list.error ?? series.error);
      throw new Error("Could not load products");
    }
    return {
      total: list.count ?? 0,
      products: list.data.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        model: p.model,
        series: p.series,
        image: asStringList(p.images)[0] ?? null,
      })),
      series: series.data
        .filter((s) => s.series)
        .map((s) => ({ name: s.series ?? "", count: s.product_count ?? 0 })),
    };
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }): Promise<ProductDetail | null> => {
    const { data: p, error } = await publicSupabase()
      .from("products")
      .select("id, slug, name, model, series, description, images, specs, categories(slug, name)")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) {
      console.error("getProduct failed", error);
      throw new Error("Could not load the product");
    }
    if (!p || !p.categories) return null;
    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      model: p.model,
      series: p.series,
      description: p.description,
      images: asStringList(p.images),
      specs: asSpecs(p.specs),
      category: { slug: p.categories.slug, name: p.categories.name },
    };
  });
