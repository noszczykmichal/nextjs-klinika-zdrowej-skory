import { render, screen } from "@testing-library/react";

import ItemsList from "@/components/ui/custom/ItemsList/ItemsList";
import { mockListItem } from "@/test-utils/mockData";
import { ListItemData } from "@/types/types";

// ListItem has its own test; here it only needs to show which item it got.
vi.mock("@/components/ui/custom/ItemsList/ListItem/ListItem", () => ({
  default: ({ itemData }: { itemData: ListItemData }) => (
    <li>{itemData.title}</li>
  ),
}));

const items: ListItemData[] = [
  mockListItem,
  { ...mockListItem, _id: "2", title: "Peeling kawitacyjny" },
  { ...mockListItem, _id: "3", title: "Oczyszczanie wodorowe" },
];

describe("ItemsList component", () => {
  it("renders one list item per entry, in order", () => {
    render(<ItemsList listItemsData={items} />);

    const listItems = screen.getAllByRole("listitem");

    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(listItems.map((item) => item.textContent)).toEqual([
      "Mezoterapia igłowa",
      "Peeling kawitacyjny",
      "Oczyszczanie wodorowe",
    ]);
    expect(screen.queryByText("Lista jest pusta.")).not.toBeInTheDocument();
  });

  it.each([
    ["null", null],
    ["an empty array", []],
  ])("shows the default message for %s", (_label, listItemsData) => {
    render(<ItemsList listItemsData={listItemsData} />);

    expect(screen.getByText("Lista jest pusta.")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("shows a custom message when the list is empty", () => {
    render(
      <ItemsList
        listItemsData={[]}
        emptyMessage="Brak wpisów w tej kategorii."
      />,
    );

    expect(
      screen.getByText("Brak wpisów w tej kategorii."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Lista jest pusta.")).not.toBeInTheDocument();
  });
});
