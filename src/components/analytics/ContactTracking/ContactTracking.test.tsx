import { fireEvent, render, screen } from "@testing-library/react";
import type { MouseEvent } from "react";

import { ContactTracking } from "@/components/analytics/ContactTracking/ContactTracking";
import { trackConversion } from "@/lib/gtag";

vi.mock("@/lib/gtag", () => ({
  LABELS: { phone: "phone-label", form: "form-label", booksy: "booksy-label" },
  trackConversion: vi.fn(),
}));

// jsdom can't navigate, so the links only swallow the click.
const preventNavigation = (event: MouseEvent) => event.preventDefault();

const renderPage = () =>
  render(
    <>
      <ContactTracking />
      <a href="tel:+48123456789" onClick={preventNavigation}>
        Zadzwoń
      </a>
      <a
        href="https://booksy.com/pl-pl/13989_olga-noszczyk"
        onClick={preventNavigation}
      >
        <span>Umów wizytę</span>
      </a>
      <a href="/kontakt" onClick={preventNavigation}>
        Kontakt
      </a>
      <a
        href="tel:+48987654321"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        Zadzwoń teraz
      </a>
      <button type="button">Wyślij</button>
    </>,
  );

describe("ContactTracking component", () => {
  it("renders nothing", () => {
    const { container } = render(<ContactTracking />);

    expect(container).toBeEmptyDOMElement();
  });

  it("tracks a phone conversion when a tel: link is clicked", () => {
    renderPage();

    fireEvent.click(screen.getByRole("link", { name: "Zadzwoń" }));

    expect(trackConversion).toHaveBeenCalledTimes(1);
    expect(trackConversion).toHaveBeenCalledWith("phone-label");
  });

  it("tracks a Booksy conversion when the click lands inside a Booksy link", () => {
    renderPage();

    fireEvent.click(screen.getByText("Umów wizytę"));

    expect(trackConversion).toHaveBeenCalledTimes(1);
    expect(trackConversion).toHaveBeenCalledWith("booksy-label");
  });

  it("tracks the click even when the link stops propagation", () => {
    renderPage();

    fireEvent.click(screen.getByRole("link", { name: "Zadzwoń teraz" }));

    expect(trackConversion).toHaveBeenCalledWith("phone-label");
  });

  it.each([
    ["an internal link", () => screen.getByRole("link", { name: "Kontakt" })],
    ["a button", () => screen.getByRole("button", { name: "Wyślij" })],
  ])("ignores clicks on %s", (_name, getElement) => {
    renderPage();

    fireEvent.click(getElement());

    expect(trackConversion).not.toHaveBeenCalled();
  });

  it("stops tracking once unmounted", () => {
    const { unmount } = render(<ContactTracking />);
    unmount();

    const { getByRole } = render(
      <a href="tel:+48123456789" onClick={preventNavigation}>
        Zadzwoń
      </a>,
    );
    fireEvent.click(getByRole("link", { name: "Zadzwoń" }));

    expect(trackConversion).not.toHaveBeenCalled();
  });
});
