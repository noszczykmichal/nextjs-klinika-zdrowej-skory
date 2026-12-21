import { buildImageData } from "@/utils/sanityPageData";

const mainImage = {
  _type: "image",
  asset: { _type: "reference", _ref: "image-abc123-1000x2000-jpg" },
};

const meta = {
  dimensions: { width: 1000, height: 2000 },
  lqip: "data:image/jpeg;base64,preview",
};

describe("buildImageData", () => {
  it("uses the original dimensions and lqip when the image has no crop", () => {
    const result = buildImageData(mainImage, meta);

    expect(result.img).toMatchObject({ width: 1000, height: 2000 });
    expect(result.img.src).toContain("abc123-1000x2000.jpg");
    expect(result.base64).toBe(meta.lqip);
  });

  it("returns dimensions matching the cropped image in the URL", () => {
    const crop = { left: 0.1, right: 0.2, top: 0.05, bottom: 0.15 };
    const result = buildImageData({ ...mainImage, crop }, meta);

    expect(result.img).toMatchObject({ width: 700, height: 1600 });
    // rect = left,top,width,height of the area Sanity cuts out
    const { searchParams } = new URL(result.img.src);
    expect(searchParams.get("rect")).toBe("100,100,700,1600");
  });

  it("falls back to an empty base64 when lqip is missing", () => {
    const result = buildImageData(mainImage, { dimensions: meta.dimensions });

    expect(result.base64).toBe("");
  });

  it("sets objectPosition only when the image has a hotspot", () => {
    const hotspot = { x: 0.5, y: 0.2, width: 0.3, height: 0.3 };

    expect(buildImageData({ ...mainImage, hotspot }, meta).objectPosition).toBe(
      "50% 20%",
    );
    expect(buildImageData(mainImage, meta).objectPosition).toBeUndefined();
  });
});
