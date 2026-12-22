import { render, screen } from "@testing-library/react";

import ResourceCard from "@/components/ui/custom/AnimatedArticle/CategoryResourceList/ResourceCard/ResourceCard";
import { urlFor } from "@/utils/clientSideUtils";
import { mockListItem } from "@/test-utils/mockData";

vi.mock("next-reveal", () => ({
  RevealWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

vi.mock("@/utils/clientSideUtils", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/utils/clientSideUtils")>()),
  urlFor: vi.fn(),
}));

describe("ResourceCard component", () => {
  beforeEach(() => {
    vi.mocked(urlFor).mockReturnValue({
      fit: () => ({ url: () => "https://cdn.sanity.io/images/test.jpg" }),
    } as unknown as ReturnType<typeof urlFor>);
  });

  it("renders the image, title and summary in a list item", () => {
    render(
      <ul>
        <ResourceCard cardData={mockListItem} resourceType="treatment" />
      </ul>,
    );

    const card = screen.getByRole("listitem");
    const image = screen.getByRole("img", { name: "Zabieg mezoterapii" });

    expect(card).toContainElement(image);
    expect(image.getAttribute("src")).toContain(
      encodeURIComponent("https://cdn.sanity.io/images/test.jpg"),
    );
    expect(
      screen.getByRole("heading", { level: 5, name: "Mezoterapia igłowa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Zabieg nawilżający i odmładzający skórę."),
    ).toBeInTheDocument();
  });

  it("positions the image using the hotspot from Sanity", () => {
    const cardDataWithHotspot = {
      ...mockListItem,
      mainImage: {
        asset: { _ref: "test-image", _type: "reference" },
        hotspot: { x: 0.5, y: 0.2, width: 0.3, height: 0.3 },
      },
    };

    render(
      <ul>
        <ResourceCard cardData={cardDataWithHotspot} resourceType="treatment" />
      </ul>,
    );

    expect(screen.getByRole("img").style.objectPosition).toBe("50% 20%");
  });

  it("keeps the default position when no hotspot is set", () => {
    render(
      <ul>
        <ResourceCard cardData={mockListItem} resourceType="treatment" />
      </ul>,
    );

    expect(screen.getByRole("img").style.objectPosition).toBe("");
  });

  it.each([
    ["treatment", "zabiegi"],
    ["training", "szkolenia"],
  ] as const)("links a %s to its page under /%s", (resourceType, route) => {
    render(
      <ul>
        <ResourceCard cardData={mockListItem} resourceType={resourceType} />
      </ul>,
    );

    expect(
      screen.getByRole("link", { name: "Więcej: Mezoterapia igłowa" }),
    ).toHaveAttribute("href", `/${route}/twarz/mezoterapia-iglowa`);
  });
});
