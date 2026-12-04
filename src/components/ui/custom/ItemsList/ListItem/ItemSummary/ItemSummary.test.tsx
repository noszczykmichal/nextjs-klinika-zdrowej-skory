import { render, screen } from "@testing-library/react";

import ItemSummary from "@/components/ui/custom/ItemsList/ListItem/ItemSummary/ItemSummary";
import { ListItemData } from "@/types/types";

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

describe("ItemSummary component", () => {
  it("renders the item title as a heading and its summary", () => {
    render(<ItemSummary itemData={itemData} rootRoute="zabiegi" />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Mezoterapia igłowa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Zabieg nawilżający i odmładzający skórę."),
    ).toBeInTheDocument();
  });

  it.each(["zabiegi", "szkolenia", "blog"] as const)(
    "links to the item page under /%s",
    (rootRoute) => {
      render(<ItemSummary itemData={itemData} rootRoute={rootRoute} />);

      expect(
        screen.getByRole("link", { name: "Więcej: Mezoterapia igłowa" }),
      ).toHaveAttribute("href", `/${rootRoute}/twarz/mezoterapia-iglowa`);
    },
  );
});
