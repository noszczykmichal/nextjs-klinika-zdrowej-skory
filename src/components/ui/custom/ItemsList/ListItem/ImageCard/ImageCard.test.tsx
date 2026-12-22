import { render, screen } from "@testing-library/react";
import { urlFor } from "@/utils/clientSideUtils";

import ImageCard from "@/components/ui/custom/ItemsList/ListItem/ImageCard/ImageCard";
import { ListItemData } from "@/types/types";

vi.mock("@/utils/clientSideUtils", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/utils/clientSideUtils")>()),
  urlFor: vi.fn(),
}));

describe("ImageCard component", () => {
  const mockItemData: ListItemData = {
    _id: "1",
    slug: { current: "test-slug" },
    category: {
      title: "Test Category",
      categorySlug: { current: "test-category" },
    },
    title: "Test Title",
    summary: "Test summary",
    mainImage: {
      _type: "image",
      asset: { _ref: "test-image", _type: "reference" },
    },
    altForMainImage: "Test alt text",
    imageData: null,
  };

  const rootRoute = "blog";

  beforeEach(() => {
    vi.mocked(urlFor).mockReturnValue({
      fit: () => ({ url: () => "https://example.com/test.jpg" }),
    } as unknown as ReturnType<typeof urlFor>);
  });

  it("renders link with correct href", () => {
    const { category, slug } = mockItemData;
    const { categorySlug } = category;

    render(<ImageCard itemData={mockItemData} rootRoute={rootRoute} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute(
      "href",
      `/${rootRoute}/${categorySlug.current}/${slug?.current}`,
    );
  });

  it("renders image with correct alt", () => {
    render(<ImageCard itemData={mockItemData} rootRoute={rootRoute} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "Test alt text");
  });

  it("positions the image using the hotspot from Sanity", () => {
    const itemDataWithHotspot: ListItemData = {
      ...mockItemData,
      mainImage: {
        asset: { _ref: "test-image", _type: "reference" },
        hotspot: { x: 0.5, y: 0.2, width: 0.3, height: 0.3 },
      },
    };

    render(<ImageCard itemData={itemDataWithHotspot} rootRoute={rootRoute} />);

    expect(screen.getByRole("img").style.objectPosition).toBe("50% 20%");
  });

  it("keeps the default position when no hotspot is set", () => {
    render(<ImageCard itemData={mockItemData} rootRoute={rootRoute} />);

    expect(screen.getByRole("img").style.objectPosition).toBe("");
  });

  it("renders category title inside overlay", () => {
    render(<ImageCard itemData={mockItemData} rootRoute={rootRoute} />);

    expect(screen.getByText("Test Category")).toBeInTheDocument();
  });
});
