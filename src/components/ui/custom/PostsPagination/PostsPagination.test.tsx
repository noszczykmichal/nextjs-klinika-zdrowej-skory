import { render, screen, within } from "@testing-library/react";

import PostsPagination, {
  getPageItems,
} from "@/components/ui/custom/PostsPagination/PostsPagination";

const PREVIOUS_LABEL = "Przejdź do poprzedniej strony";
const NEXT_LABEL = "Przejdź do następnej strony";

describe("getPageItems", () => {
  it.each([
    [1, 20, [1, 2, "ellipsis", 20]],
    [4, 20, [1, 2, 3, 4, 5, "ellipsis", 20]],
    [10, 20, [1, "ellipsis", 9, 10, 11, "ellipsis", 20]],
    [20, 20, [1, "ellipsis", 19, 20]],
  ])(
    "for page %i of %i returns %j",
    (currentPage, totalPages, expectedItems) => {
      expect(getPageItems(currentPage, totalPages)).toEqual(expectedItems);
    },
  );

  it("lists every page without ellipsis when there are few pages", () => {
    expect(getPageItems(1, 2)).toEqual([1, 2]);
    expect(getPageItems(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("fills a one-page gap with the page instead of an ellipsis", () => {
    expect(getPageItems(3, 7)).toEqual([1, 2, 3, 4, "ellipsis", 7]);
  });
});

describe("PostsPagination component", () => {
  it.each([0, 1])("renders nothing when there are %i pages", (totalPages) => {
    const { container } = render(
      <PostsPagination
        currentPage={1}
        totalPages={totalPages}
        basePath="/blog"
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("renders page links with the expected URLs", () => {
    render(<PostsPagination currentPage={2} totalPages={3} basePath="/blog" />);

    expect(
      within(screen.getByRole("navigation", { name: "Paginacja" }))
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual([
      "/blog",
      "/blog",
      "/blog?strona=2",
      "/blog?strona=3",
      "/blog?strona=3",
    ]);
  });

  it("marks only the current page as active", () => {
    render(<PostsPagination currentPage={2} totalPages={3} basePath="/blog" />);

    expect(screen.getByRole("link", { name: "Strona 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Strona 1" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(screen.getByRole("link", { name: "Strona 3" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("hides the previous link on the first page", () => {
    render(<PostsPagination currentPage={1} totalPages={3} basePath="/blog" />);

    expect(
      screen.queryByRole("link", { name: PREVIOUS_LABEL }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: NEXT_LABEL })).toHaveAttribute(
      "href",
      "/blog?strona=2",
    );
  });

  it("hides the next link on the last page", () => {
    render(<PostsPagination currentPage={3} totalPages={3} basePath="/blog" />);

    expect(
      screen.queryByRole("link", { name: NEXT_LABEL }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: PREVIOUS_LABEL })).toHaveAttribute(
      "href",
      "/blog?strona=2",
    );
  });

  it("collapses distant pages into ellipses", () => {
    render(
      <PostsPagination currentPage={10} totalPages={20} basePath="/blog" />,
    );

    expect(screen.getAllByText("Więcej stron")).toHaveLength(2);
    expect(
      screen.queryByRole("link", { name: "Strona 5" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Strona 20" })).toHaveAttribute(
      "href",
      "/blog?strona=20",
    );
  });

  it("builds links from the category base path", () => {
    render(
      <PostsPagination
        currentPage={1}
        totalPages={2}
        basePath="/blog/pielegnacja"
      />,
    );

    expect(screen.getByRole("link", { name: "Strona 2" })).toHaveAttribute(
      "href",
      "/blog/pielegnacja?strona=2",
    );
  });
});
