import { render, screen, within } from "@testing-library/react";

import { BreadcrumbWrapper } from "@/components/ui/custom/BreadcrumbWrapper/BreadcrumbWrapper";
import { RouteData } from "@/types/types";

const routesData: RouteData[] = [
  { routeName: "Zabiegi", url: "/zabiegi" },
  { routeName: "Twarz", url: "/zabiegi/twarz" },
  { routeName: "Mezoterapia igłowa" },
];

// Separators are hidden from assistive tech, so count them in the DOM.
const countSeparators = (nav: HTMLElement) =>
  nav.querySelectorAll('[data-slot="breadcrumb-separator"]').length;

describe("BreadcrumbWrapper component", () => {
  it("always starts with a link to the home page", () => {
    render(<BreadcrumbWrapper routesData={routesData} />);

    const breadcrumb = screen.getByRole("navigation", {
      name: "Ścieżka nawigacji",
    });

    expect(
      within(breadcrumb).getByRole("link", { name: "Strona główna" }),
    ).toHaveAttribute("href", "/");
  });

  it("links every route except the last one", () => {
    render(<BreadcrumbWrapper routesData={routesData} />);

    const breadcrumb = screen.getByRole("navigation", {
      name: "Ścieżka nawigacji",
    });

    expect(
      within(breadcrumb).getByRole("link", { name: "Zabiegi" }),
    ).toHaveAttribute("href", "/zabiegi");
    expect(
      within(breadcrumb).getByRole("link", { name: "Twarz" }),
    ).toHaveAttribute("href", "/zabiegi/twarz");
  });

  it("marks the last route as the current page, without an href", () => {
    render(<BreadcrumbWrapper routesData={routesData} />);

    const breadcrumb = screen.getByRole("navigation", {
      name: "Ścieżka nawigacji",
    });
    const currentPage = within(breadcrumb).getByText("Mezoterapia igłowa");

    expect(currentPage).toHaveAttribute("aria-current", "page");
    expect(currentPage).not.toHaveAttribute("href");
  });

  it("puts a separator before each route", () => {
    render(<BreadcrumbWrapper routesData={routesData} />);

    const breadcrumb = screen.getByRole("navigation", {
      name: "Ścieżka nawigacji",
    });
    expect(countSeparators(breadcrumb)).toBe(routesData.length);
  });

  it("treats a single route as the current page", () => {
    render(<BreadcrumbWrapper routesData={[{ routeName: "O nas" }]} />);

    const breadcrumb = screen.getByRole("navigation", {
      name: "Ścieżka nawigacji",
    });

    expect(within(breadcrumb).getByText("O nas")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(countSeparators(breadcrumb)).toBe(1);
  });

  it("shows only the home link and a trailing separator without routes", () => {
    render(<BreadcrumbWrapper />);

    const breadcrumb = screen.getByRole("navigation", {
      name: "Ścieżka nawigacji",
    });

    expect(
      within(breadcrumb).getByRole("link", { name: "Strona główna" }),
    ).toBeVisible();
    expect(breadcrumb.querySelector('[aria-current="page"]')).toBeNull();
    expect(countSeparators(breadcrumb)).toBe(1);
  });
});
