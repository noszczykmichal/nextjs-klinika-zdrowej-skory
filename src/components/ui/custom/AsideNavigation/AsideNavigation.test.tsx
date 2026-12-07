import { render, screen, within } from "@testing-library/react";

import AsideNavigation from "@/components/ui/custom/AsideNavigation/AsideNavigation";
import { getCategoriesNavData } from "@/utils/sanityPageData";
import { ResourceCategory } from "@/types/types";

vi.mock("@/utils/sanityPageData", () => ({
  getCategoriesNavData: vi.fn(),
}));

const categories = [
  { _id: "c1", title: "Twarz", categorySlug: { current: "twarz" } },
  { _id: "c2", title: "Ciało", categorySlug: { current: "cialo" } },
  { _id: "c3", title: "Włosy", categorySlug: { current: "wlosy" } },
] as ResourceCategory[];

// AsideNavigation is an async server component: resolve it, then render.
const renderAside = async (props: Parameters<typeof AsideNavigation>[0]) =>
  render(await AsideNavigation(props));

const getLinks = () => within(screen.getByRole("list")).getAllByRole("link");

describe("AsideNavigation component", () => {
  beforeEach(() => {
    vi.mocked(getCategoriesNavData).mockResolvedValue(categories);
  });

  it("fetches the categories of the given resource type", async () => {
    await renderAside({ resourceType: "training" });

    expect(getCategoriesNavData).toHaveBeenCalledWith("training");
  });

  it("shows a heading and links to every category", async () => {
    await renderAside({ resourceType: "treatment" });

    expect(
      screen.getByRole("heading", { level: 4, name: "Zobacz również:" }),
    ).toBeInTheDocument();
    expect(getLinks().map((link) => link.textContent)).toEqual([
      "Twarz",
      "Ciało",
      "Włosy",
    ]);
  });

  it.each([
    ["treatment", "zabiegi"],
    ["training", "szkolenia"],
  ] as const)("links %s categories under /%s", async (resourceType, route) => {
    await renderAside({ resourceType });

    expect(screen.getByRole("link", { name: "Ciało" })).toHaveAttribute(
      "href",
      `/${route}/cialo`,
    );
  });

  it("leaves out the category the visitor is already on", async () => {
    await renderAside({ resourceType: "treatment", currentCategory: "cialo" });

    expect(getLinks().map((link) => link.textContent)).toEqual([
      "Twarz",
      "Włosy",
    ]);
  });
});
