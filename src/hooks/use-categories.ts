import { getRouteApi } from "@tanstack/react-router";

const rootApi = getRouteApi("__root__");

/** Categories loaded once by the root route and shared by every page. */
export function useCategories() {
  return rootApi.useLoaderData();
}
