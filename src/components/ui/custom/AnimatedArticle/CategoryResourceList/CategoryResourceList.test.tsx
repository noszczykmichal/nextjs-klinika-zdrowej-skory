import { render, screen } from "@testing-library/react";

import CategoryResourceList from "@/components/ui/custom/AnimatedArticle/CategoryResourceList/CategoryResourceList";
import { mockListItem } from "@/test-utils/mockData";
import { ListItemData, ResourceType } from "@/types/types";

// ResourceCard has its own test; here it only shows what it was given.
vi.mock(
  "@/components/ui/custom/AnimatedArticle/CategoryResourceList/ResourceCard/ResourceCard",
  () => ({
    default: ({
      cardData,
      resourceType,
    }: {
      cardData: ListItemData;
      resourceType: ResourceType;
    }) => (
      <li>
        {cardData.title} ({resourceType})
      </li>
    ),
  }),
);

const resources: ListItemData[] = [
  mockListItem,
  { ...mockListItem, _id: "2", title: "Peeling kawitacyjny" },
];

describe("CategoryResourceList component", () => {
  it.each([
    ["treatment", "Polecane zabiegi:"],
    ["training", "Szkolenia z tej kategorii:"],
  ] as const)("titles a %s list %j", (resourceType, heading) => {
    render(
      <CategoryResourceList
        resources={resources}
        resourceType={resourceType}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: heading }),
    ).toBeInTheDocument();
  });

  it("renders one card per resource, in order, with the list's type", () => {
    render(
      <CategoryResourceList resources={resources} resourceType="training" />,
    );

    const cards = screen.getAllByRole("listitem");

    expect(cards.map((card) => card.textContent)).toEqual([
      "Mezoterapia igłowa (training)",
      "Peeling kawitacyjny (training)",
    ]);
  });
});
