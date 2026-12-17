import type { Category } from "@/data/site";

export type Spec = { label: string; value: string };
export type CatalogCategory = Category & { id: string; sortOrder: number };
export type SeriesCount = { name: string; count: number };
export type ProductCard = {
  id: string;
  slug: string;
  name: string;
  model: string | null;
  series: string;
  image: string | null;
};
export type ProductList = { products: ProductCard[]; total: number; series: SeriesCount[] };
export type ProductDetail = {
  id: string;
  slug: string;
  name: string;
  model: string | null;
  series: string;
  description: string;
  images: string[];
  specs: Spec[];
  category: { slug: string; name: string };
};

export const PAGE_SIZE = 24;

function field(o: unknown, key: string): string {
  if (o && typeof o === "object") {
    const v = (o as Record<string, unknown>)[key];
    if (typeof v === "string") return v;
    if (typeof v === "number") return String(v);
  }
  return "";
}

export function asStringList(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x !== "") : [];
}

function asPairs<A extends string, B extends string>(v: unknown, a: A, b: B) {
  if (!Array.isArray(v)) return [];
  return v
    .map((o) => ({ [a]: field(o, a), [b]: field(o, b) }) as Record<A | B, string>)
    .filter((o) => o[a] !== "");
}

export const asSpecs = (v: unknown): Spec[] => asPairs(v, "label", "value");
export const asFeatures = (v: unknown) => asPairs(v, "title", "text");
export const asSeries = (v: unknown) => asPairs(v, "name", "text");
