export const PAGE_QUERY_PARAM = "strona";

export type PageParam = string | string[] | undefined;

export type PageSearchParams = Promise<{
  [key: string]: PageParam;
}>;

/** page 1 lives on the bare path so it has a single canonical URL */
export function getPageHref(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}?${PAGE_QUERY_PARAM}=${page}`;
}

/** reads the raw `?strona=` value from a page's searchParams */
export async function getPageParam(searchParams: PageSearchParams) {
  return (await searchParams)[PAGE_QUERY_PARAM];
}

/**
 * returns the requested page number; never fails: a repeated param uses its
 * first value, "02" becomes 2, and anything that isn't a positive integer
 * ("abc", "0", "2.5", missing) falls back to the first page
 */
export function parsePageParam(param: PageParam) {
  const page = Number(Array.isArray(param) ? param[0] : param);

  return Number.isInteger(page) && page >= 1 ? page : 1;
}

/**
 * clamps the requested page to the existing ones and tells whether the
 * request has to be redirected to the page's canonical URL
 * (basePath for page 1, basePath?strona=N otherwise)
 *
 * @returns the page to render and the URL to redirect to, or null when the
 * request is already on the canonical URL
 */
export function resolvePage({
  basePath,
  pageParam,
  totalPages,
}: {
  basePath: string;
  pageParam: PageParam;
  totalPages: number;
}): { page: number; redirectTo: string | null } {
  // out-of-range pages are clamped to the last existing page
  // (or the first one when there is nothing to list)
  const page = Math.min(parsePageParam(pageParam), Math.max(totalPages, 1));

  const isCanonicalUrl =
    page === 1 ? pageParam === undefined : pageParam === String(page);

  return {
    page,
    redirectTo: isCanonicalUrl ? null : getPageHref(basePath, page),
  };
}
