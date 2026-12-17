import { queryOptions } from "@tanstack/react-query";

import { getCategories, getProduct, listProducts } from "./catalog.functions";

export const categoriesQuery = () =>
  queryOptions({ queryKey: ["categories"], queryFn: () => getCategories(), staleTime: 60_000 });

export const productsQuery = (input: { categoryId: string; series?: string; page: number }) =>
  queryOptions({
    queryKey: ["products", input.categoryId, input.series ?? "", input.page],
    queryFn: () => listProducts({ data: input }),
    staleTime: 30_000,
  });

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: () => getProduct({ data: { slug } }),
    staleTime: 30_000,
  });
