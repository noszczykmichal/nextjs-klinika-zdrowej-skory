import { notFound, permanentRedirect } from "next/navigation";

import { categoryGuard } from "@/utils/clientSideUtils";

// Like the real ones, both helpers throw to stop rendering.
vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  permanentRedirect: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT ${url}`);
  }),
}));

describe("categoryGuard", () => {
  it("lets the page render when the category in the URL is canonical", () => {
    expect(() =>
      categoryGuard({
        categoryFromParams: "twarz",
        categorySlugFromSanity: "twarz",
        resourceSlugFromParams: "mezoterapia",
        mainRoute: "zabiegi",
      }),
    ).not.toThrow();

    expect(notFound).not.toHaveBeenCalled();
    expect(permanentRedirect).not.toHaveBeenCalled();
  });

  it("returns 404 when the resource has no category", () => {
    expect(() =>
      categoryGuard({
        categoryFromParams: "twarz",
        categorySlugFromSanity: undefined,
        resourceSlugFromParams: "mezoterapia",
        mainRoute: "zabiegi",
      }),
    ).toThrow("NEXT_NOT_FOUND");

    expect(notFound).toHaveBeenCalledTimes(1);
    expect(permanentRedirect).not.toHaveBeenCalled();
  });

  it("returns 404 when the category slug is empty", () => {
    expect(() =>
      categoryGuard({
        categoryFromParams: "",
        categorySlugFromSanity: "",
        resourceSlugFromParams: "mezoterapia",
        mainRoute: "zabiegi",
      }),
    ).toThrow("NEXT_NOT_FOUND");
  });

  it.each([
    ["zabiegi", "cialo", "twarz", "mezoterapia"],
    ["szkolenia", "stare-szkolenia", "kosmetologia", "kurs-podstawowy"],
    ["blog", "porady", "pielegnacja", "jak-dbac-o-skore"],
  ] as const)(
    "redirects /%s/%s to the canonical category %s",
    (mainRoute, categoryFromParams, categorySlugFromSanity, resourceSlug) => {
      const canonicalUrl = `/${mainRoute}/${categorySlugFromSanity}/${resourceSlug}`;

      expect(() =>
        categoryGuard({
          categoryFromParams,
          categorySlugFromSanity,
          resourceSlugFromParams: resourceSlug,
          mainRoute,
        }),
      ).toThrow(`NEXT_REDIRECT ${canonicalUrl}`);

      expect(permanentRedirect).toHaveBeenCalledTimes(1);
      expect(permanentRedirect).toHaveBeenCalledWith(canonicalUrl);
      expect(notFound).not.toHaveBeenCalled();
    },
  );
});
