import { describe, expect, it } from "vitest";

import { matchImageToModel, parseProductSheet, planImport } from "@/lib/catalog-import";

const categories = [
  { id: "c1", name: "Entry Doors", slug: "entry-doors" },
  { id: "c2", name: "Tiles", slug: "tiles" },
];

describe("bulk product import", () => {
  it("turns extra columns into specification rows", () => {
    const { items, errors } = parseProductSheet(
      [
        ["Category", "Model", "Name", "Series", "Material", "Size"],
        ["Entry Doors", "CY-9001", "Carved Entry Door", "Villa Double Doors", "Cast aluminium", ""],
      ],
      categories,
    );
    expect(errors).toEqual([]);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      categoryId: "c1",
      model: "CY-9001",
      name: "Carved Entry Door",
      series: "Villa Double Doors",
      specs: [{ label: "Material", value: "Cast aluminium" }],
    });
  });

  it("accepts Chinese column titles and reports rows it cannot place", () => {
    const { items, errors } = parseProductSheet(
      [
        ["类目", "型号", "名称"],
        ["tiles", "T-1", "Marble tile"],
        ["Kitchens", "K-1", "Cabinet"],
        ["Tiles", "", "No model"],
      ],
      categories,
    );
    expect(items.map((i) => i.model)).toEqual(["T-1"]);
    expect(errors).toHaveLength(2);
  });

  it("updates a model that already exists and adds a new one", () => {
    const { items } = parseProductSheet(
      [
        ["Category", "Model"],
        ["Entry Doors", "cy-8122"],
        ["Entry Doors", "CY-9001"],
      ],
      categories,
    );
    const plan = planImport(items, [{ id: "p1", model: "CY-8122" }]);
    expect(plan.updates.map((u) => u.id)).toEqual(["p1"]);
    expect(plan.inserts.map((i) => i.model)).toEqual(["CY-9001"]);
  });

  it("matches an image to its model by file name", () => {
    const models = ["CY-812", "CY-8122", "XN-101"];
    expect(matchImageToModel("CY-8122.jpg", models)).toBe("CY-8122");
    expect(matchImageToModel("cy-8122_detail.JPG", models)).toBe("CY-8122");
    expect(matchImageToModel("CY-812 (2).png", models)).toBe("CY-812");
    expect(matchImageToModel("CY-81229.jpg", models)).toBeNull();
    expect(matchImageToModel("photo.jpg", models)).toBeNull();
  });
});
