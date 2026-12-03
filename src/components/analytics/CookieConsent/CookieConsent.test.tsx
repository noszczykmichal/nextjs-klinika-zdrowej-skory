import { act, fireEvent, render, screen } from "@testing-library/react";

import { CookieConsent } from "@/components/analytics/CookieConsent/CookieConsent";
import { CONSENT_KEY, updateConsent } from "@/lib/gtag";

vi.mock("@/lib/gtag", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/gtag")>()),
  updateConsent: vi.fn(),
}));

describe("CookieConsent component", () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("asks for consent when no choice has been saved", () => {
    render(<CookieConsent />);

    const banner = screen.queryByRole("dialog", {
      name: "Zgoda na pliki cookie",
    });

    expect(banner).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "polityce prywatności" }),
    ).toHaveAttribute("href", "/polityka-prywatnosci");
  });

  it.each(["granted", "denied"])(
    "stays hidden when the visitor has already chosen %s",
    (choice) => {
      localStorage.setItem(CONSENT_KEY, choice);

      render(<CookieConsent />);

      const banner = screen.queryByRole("dialog", {
        name: "Zgoda na pliki cookie",
      });

      expect(banner).not.toBeInTheDocument();
    },
  );

  it.each([
    ["Akceptuję", "granted"],
    ["Odrzuć", "denied"],
  ])("clicking %s saves and applies %s", (buttonName, choice) => {
    render(<CookieConsent />);

    fireEvent.click(screen.getByRole("button", { name: buttonName }));

    expect(localStorage.getItem(CONSENT_KEY)).toBe(choice);
    expect(updateConsent).toHaveBeenCalledTimes(1);
    expect(updateConsent).toHaveBeenCalledWith(choice);

    const banner = screen.queryByRole("dialog", {
      name: "Zgoda na pliki cookie",
    });

    expect(banner).not.toBeInTheDocument();
  });

  it("hides when consent is given in another tab", () => {
    render(<CookieConsent />);

    act(() => {
      localStorage.setItem(CONSENT_KEY, "granted");
      window.dispatchEvent(new StorageEvent("storage", { key: CONSENT_KEY }));
    });

    const banner = screen.queryByRole("dialog", {
      name: "Zgoda na pliki cookie",
    });

    expect(banner).not.toBeInTheDocument();
  });

  describe("when localStorage is unavailable", () => {
    it("still asks for consent", () => {
      vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
        throw new Error("SecurityError");
      });

      render(<CookieConsent />);

      const banner = screen.queryByRole("dialog", {
        name: "Zgoda na pliki cookie",
      });

      expect(banner).toBeInTheDocument();
    });

    it("still applies the choice and hides the banner", () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new Error("QuotaExceededError");
      });

      render(<CookieConsent />);
      fireEvent.click(screen.getByRole("button", { name: "Akceptuję" }));

      expect(updateConsent).toHaveBeenCalledWith("granted");

      const banner = screen.queryByRole("dialog", {
        name: "Zgoda na pliki cookie",
      });

      expect(banner).not.toBeInTheDocument();
    });
  });
});
