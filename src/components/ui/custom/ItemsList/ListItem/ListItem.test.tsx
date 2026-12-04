import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";

import ListItem from "@/components/ui/custom/ItemsList/ListItem/ListItem";
import { urlFor } from "@/utils/clientSideUtils";
import { ListItemData } from "@/types/types";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

vi.mock("next-reveal", () => ({
  RevealWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

vi.mock("@/utils/clientSideUtils", () => ({
  urlFor: vi.fn(),
}));

const itemData: ListItemData = {
  _id: "1",
  slug: { current: "mezoterapia-iglowa" },
  category: {
    title: "Twarz",
    categorySlug: { current: "twarz" },
  },
  title: "Mezoterapia igłowa",
  summary: "Zabieg nawilżający i odmładzający skórę.",
  mainImage: {
    _type: "image",
    asset: { _ref: "image-1", _type: "reference" },
  },
  altForMainImage: "Zabieg mezoterapii",
  imageData: null,
};

describe("ListItem component", () => {
  beforeEach(() => {
    vi.mocked(urlFor).mockReturnValue({
      fit: () => ({ url: () => "https://cdn.sanity.io/images/test.jpg" }),
    } as unknown as ReturnType<typeof urlFor>);
  });

  it("renders the item's image card and summary in a list item", () => {
    vi.mocked(usePathname).mockReturnValue("/zabiegi/twarz");

    render(
      <ul>
        <ListItem itemData={itemData} />
      </ul>,
    );

    const listItem = screen.getByRole("listitem");

    expect(listItem).toContainElement(
      screen.getByRole("img", { name: "Zabieg mezoterapii" }),
    );
    expect(listItem).toContainElement(
      screen.getByRole("heading", { name: "Mezoterapia igłowa" }),
    );
  });

  it.each([
    ["/blog", "blog"],
    ["/blog/pielegnacja", "blog"],
    ["/zabiegi", "zabiegi"],
    ["/zabiegi/twarz", "zabiegi"],
    ["/szkolenia/kosmetologia", "szkolenia"],
    ["/", "szkolenia"],
  ])("on %s links both the image and the button under /%s", (path, route) => {
    vi.mocked(usePathname).mockReturnValue(path);

    render(
      <ul>
        <ListItem itemData={itemData} />
      </ul>,
    );

    const expectedHref = `/${route}/twarz/mezoterapia-iglowa`;
    const links = screen.getAllByRole("link");

    expect(links).toHaveLength(2);
    links.forEach((link) => {
      expect(link).toHaveAttribute("href", expectedHref);
    });
  });
});
