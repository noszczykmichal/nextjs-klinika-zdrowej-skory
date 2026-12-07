import { render, screen } from "@testing-library/react";

import ItemSummary from "@/components/ui/custom/ItemsList/ListItem/ItemSummary/ItemSummary";
import { mockListItem } from "@/test-utils/mockData";

describe("ItemSummary component", () => {
  it("renders the item title as a heading and its summary", () => {
    render(<ItemSummary itemData={mockListItem} rootRoute="zabiegi" />);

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
      render(<ItemSummary itemData={mockListItem} rootRoute={rootRoute} />);

      expect(
        screen.getByRole("link", { name: "Więcej: Mezoterapia igłowa" }),
      ).toHaveAttribute("href", `/${rootRoute}/twarz/mezoterapia-iglowa`);
    },
  );
});
