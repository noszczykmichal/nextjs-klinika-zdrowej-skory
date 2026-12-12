import {
  getPageHref,
  getPageParam,
  PageParam,
  parsePageParam,
  resolvePage,
} from "@/utils/pagination";

describe("getPageHref", () => {
  it("uses the bare path for the first page", () => {
    expect(getPageHref("/blog", 1)).toBe("/blog");
  });

  it("adds the page query param for later pages", () => {
    expect(getPageHref("/blog", 3)).toBe("/blog?strona=3");
    expect(getPageHref("/blog/pielegnacja", 2)).toBe(
      "/blog/pielegnacja?strona=2",
    );
  });
});

describe("getPageParam", () => {
  it("reads the strona value from search params", async () => {
    await expect(
      getPageParam(Promise.resolve({ strona: "3", utm_source: "ads" })),
    ).resolves.toBe("3");
  });

  it("returns undefined when the param is missing", async () => {
    await expect(getPageParam(Promise.resolve({}))).resolves.toBeUndefined();
  });
});

describe("parsePageParam", () => {
  it.each<[string, PageParam, number]>([
    ["a missing param", undefined, 1],
    ["a plain page number", "3", 3],
    ["a number with a leading zero", "02", 2],
    ["the first value of a repeated param", ["4", "2"], 4],
    ["text", "abc", 1],
    ["zero", "0", 1],
    ["a negative number", "-3", 1],
    ["a decimal", "2.5", 1],
    ["an empty value", "", 1],
    ["an empty repeated param", [], 1],
  ])("handles %s", (_label, param, expectedPage) => {
    expect(parsePageParam(param)).toBe(expectedPage);
  });
});

describe("resolvePage", () => {
  const basePath = "/blog";

  it.each<[string, PageParam, number]>([
    ["the first page on the bare path", undefined, 1],
    ["a later page on its canonical URL", "3", 3],
    ["the last page", "5", 5],
  ])("keeps %s without a redirect", (_label, pageParam, expectedPage) => {
    expect(resolvePage({ basePath, pageParam, totalPages: 5 })).toEqual({
      page: expectedPage,
      redirectTo: null,
    });
  });

  it.each<[string, PageParam, number, string]>([
    ["an explicit first page", "1", 1, "/blog"],
    ["a page with a leading zero", "02", 2, "/blog?strona=2"],
    ["a repeated param", ["2", "4"], 2, "/blog?strona=2"],
    ["a malformed value", "abc", 1, "/blog"],
    ["an out-of-range page", "99", 5, "/blog?strona=5"],
  ])(
    "redirects %s to its canonical URL",
    (_label, pageParam, expectedPage, expectedRedirect) => {
      expect(resolvePage({ basePath, pageParam, totalPages: 5 })).toEqual({
        page: expectedPage,
        redirectTo: expectedRedirect,
      });
    },
  );

  it("redirects out-of-range pages to the bare path when there is one page", () => {
    expect(resolvePage({ basePath, pageParam: "2", totalPages: 1 })).toEqual({
      page: 1,
      redirectTo: "/blog",
    });
  });

  it("falls back to the first page when there is nothing to list", () => {
    expect(resolvePage({ basePath, pageParam: "3", totalPages: 0 })).toEqual({
      page: 1,
      redirectTo: "/blog",
    });
    expect(
      resolvePage({ basePath, pageParam: undefined, totalPages: 0 }),
    ).toEqual({ page: 1, redirectTo: null });
  });

  it("builds the redirect from a category base path", () => {
    expect(
      resolvePage({
        basePath: "/blog/pielegnacja",
        pageParam: "10",
        totalPages: 3,
      }),
    ).toEqual({ page: 3, redirectTo: "/blog/pielegnacja?strona=3" });
  });
});
