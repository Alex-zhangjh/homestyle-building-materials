import type { Spec } from "./catalog";

export type ImportCategory = { id: string; name: string; slug: string };
export type ImportItem = {
  row: number;
  categoryId: string;
  model: string;
  name: string;
  series: string;
  description: string;
  specs: Spec[];
};

const columns = {
  category: ["category", "类目", "品类", "分类"],
  model: ["model", "型号", "sku"],
  name: ["name", "名称", "商品名称", "产品名称"],
  series: ["series", "系列"],
  description: ["description", "描述", "简介"],
} as const;
type ColumnKey = keyof typeof columns;

const text = (v: unknown) => (v == null ? "" : v instanceof Date ? v.toISOString().slice(0, 10) : String(v).trim());
const norm = (s: string) => s.trim().toLowerCase();

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Reads a product sheet: the first row holds column titles. Category, Model, Name, Series and
 * Description are recognised (in English or Chinese); every other titled column becomes a
 * specification row with the column title as its label.
 */
export function parseProductSheet(
  rows: readonly (readonly unknown[])[],
  categories: readonly ImportCategory[],
): { items: ImportItem[]; errors: string[] } {
  const errors: string[] = [];
  const header = (rows[0] ?? []).map(text);
  const index: Partial<Record<ColumnKey, number>> = {};
  const specColumns: { i: number; label: string }[] = [];
  header.forEach((title, i) => {
    if (!title) return;
    const key = (Object.keys(columns) as ColumnKey[]).find((k) =>
      (columns[k] as readonly string[]).includes(norm(title)),
    );
    if (key) index[key] = i;
    else specColumns.push({ i, label: title });
  });
  if (index.category === undefined || index.model === undefined) {
    return { items: [], errors: ["表格第一行必须包含「Category（类目）」和「Model（型号）」两列。"] };
  }
  const cell = (r: readonly unknown[], k: ColumnKey) => {
    const i = index[k];
    return i === undefined ? "" : text(r[i]);
  };
  const byModel = new Map<string, ImportItem>();
  rows.slice(1).forEach((r, n) => {
    const row = n + 2;
    if (r.every((v) => text(v) === "")) return;
    const model = cell(r, "model");
    const categoryName = cell(r, "category");
    if (!model) {
      errors.push(`第 ${row} 行：缺少型号。`);
      return;
    }
    const category = categories.find(
      (c) => norm(c.name) === norm(categoryName) || c.slug === norm(categoryName),
    );
    if (!category) {
      errors.push(`第 ${row} 行：找不到类目「${categoryName}」。`);
      return;
    }
    // A model listed twice keeps its last row.
    byModel.set(norm(model), {
      row,
      categoryId: category.id,
      model,
      name: cell(r, "name") || model,
      series: cell(r, "series"),
      description: cell(r, "description"),
      specs: specColumns
        .map((c) => ({ label: c.label, value: text(r[c.i]) }))
        .filter((s) => s.value !== ""),
    });
  });
  return { items: [...byModel.values()], errors };
}

/** A model already in the catalogue is updated; a new model is added. */
export function planImport(
  items: readonly ImportItem[],
  existing: readonly { id: string; model: string | null }[],
): { inserts: ImportItem[]; updates: { id: string; item: ImportItem }[] } {
  const ids = new Map(existing.filter((e) => e.model).map((e) => [norm(e.model ?? ""), e.id]));
  const inserts: ImportItem[] = [];
  const updates: { id: string; item: ImportItem }[] = [];
  for (const item of items) {
    const id = ids.get(norm(item.model));
    if (id) updates.push({ id, item });
    else inserts.push(item);
  }
  return { inserts, updates };
}

/**
 * Finds the model an image belongs to from its file name: the name is the model itself, or the
 * model followed by a separator ("CY-8122_detail.jpg", "CY-8122 (2).png"). The longest model wins.
 */
export function matchImageToModel(fileName: string, models: readonly string[]): string | null {
  const base = norm(fileName.replace(/\.[^.]+$/, ""));
  let best: string | null = null;
  for (const model of models) {
    const m = norm(model);
    if (!m || !base.startsWith(m)) continue;
    const next = base.charAt(m.length);
    if (next !== "" && /[a-z0-9]/.test(next)) continue;
    if (!best || m.length > norm(best).length) best = model;
  }
  return best;
}
