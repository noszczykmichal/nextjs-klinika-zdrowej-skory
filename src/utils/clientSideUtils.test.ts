import { notFound, permanentRedirect } from "next/navigation";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

import { categoryGuard, getObjectPosition } from "@/utils/clientSideUtils";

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

describe("getObjectPosition", () => {
  const image = {
    _type: "image",
    asset: { _type: "reference", _ref: "image-abc123-1000x2000-jpg" },
  };
  const hotspot = { x: 0.5, y: 0.2, width: 0.3, height: 0.3 };

  it.each([
    ["no hotspot", image],
    ["a null hotspot", { ...image, hotspot: null }],
    [
      "only a crop",
      { ...image, crop: { left: 0, right: 0, top: 0.1, bottom: 0 } },
    ],
    ["only an image id", "image-abc123-1000x2000-jpg"],
  ])("returns undefined for an image with %s", (_case, source) => {
    expect(getObjectPosition(source as SanityImageSource)).toBeUndefined();
  });

  it("uses the hotspot position when the image has no crop", () => {
    expect(getObjectPosition({ ...image, hotspot })).toBe("50% 20%");
  });

  it("recalculates the position relative to the cropped area", () => {
    const crop = { left: 0.2, right: 0, top: 0.1, bottom: 0.4 };

    // x: (0.5 - 0.2) / 0.8, y: (0.2 - 0.1) / 0.5
    expect(getObjectPosition({ ...image, hotspot, crop })).toBe("37.5% 20%");
  });

  it("stays within the image when the hotspot is in the cropped-off part", () => {
    const crop = { left: 0.6, right: 0, top: 0, bottom: 0.9 };

    expect(getObjectPosition({ ...image, hotspot, crop })).toBe("0% 100%");
  });
});
