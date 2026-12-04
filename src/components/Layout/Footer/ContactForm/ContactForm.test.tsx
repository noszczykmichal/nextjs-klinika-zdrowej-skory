vi.mock("@/lib/gtag", () => ({
  LABELS: { phone: "phone-label", form: "form-label", booksy: "booksy-label" },
  trackConversion: vi.fn(),
}));

import { fireEvent, render, screen } from "@testing-library/react";

import ContactForm from "@/components/Layout/Footer/ContactForm/ContactForm";
import { trackConversion } from "@/lib/gtag";

const validValues = {
  full_name: "Anna Kowalska",
  email: "anna@example.com",
  tel: "123456789",
  message: "Chciałabym umówić wizytę.",
};

const POLISH_ERROR = "Błąd: Nie udało się wysłać wiadomości";

const mockFetchResponse = (status: number, body: unknown) =>
  vi.mocked(fetch).mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response);

const fillAndSubmit = () => {
  fireEvent.change(screen.getByLabelText("Imię i Nazwisko"), {
    target: { value: validValues.full_name },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: validValues.email },
  });
  fireEvent.change(screen.getByLabelText("Telefon"), {
    target: { value: validValues.tel },
  });
  fireEvent.change(screen.getByLabelText("Wiadomość"), {
    target: { value: validValues.message },
  });
  fireEvent.click(screen.getByRole("button", { name: "Wyślij" }));
};

const findErrorAlert = () =>
  screen.findByRole("alert", { name: "Coś poszło nie tak..." });

describe("ContactForm component", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    // Failures are logged on purpose; keep the test output clean.
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<ContactForm />);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("sends the form data to Formspree and tracks a conversion on success", async () => {
    mockFetchResponse(200, { ok: true });

    fillAndSubmit();

    expect(
      await screen.findByRole("status", { name: "Wiadomość wysłana!" }),
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);

    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe("https://formspree.io/f/xvgrklwk");
    expect(options).toMatchObject({ method: "POST" });
    expect(JSON.parse(options!.body as string)).toEqual(validValues);

    expect(trackConversion).toHaveBeenCalledWith("form-label");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the Polish error message when Formspree rejects the submission", async () => {
    mockFetchResponse(429, {});

    fillAndSubmit();

    expect(await findErrorAlert()).toHaveTextContent(POLISH_ERROR);
    expect(trackConversion).not.toHaveBeenCalled();
    expect(console.error).toHaveBeenCalled();
    expect(
      screen.queryByRole("status", { name: "Wiadomość wysłana!" }),
    ).not.toBeInTheDocument();
  });

  it("shows the Polish error message instead of the raw text when the network fails", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("Failed to fetch"));

    fillAndSubmit();

    expect(await findErrorAlert()).toHaveTextContent(POLISH_ERROR);
    expect(screen.queryByText(/Failed to fetch/)).not.toBeInTheDocument();
    expect(trackConversion).not.toHaveBeenCalled();
  });

  it("does not submit when required fields are empty", () => {
    fireEvent.click(screen.getByRole("button", { name: "Wyślij" }));

    expect(fetch).not.toHaveBeenCalled();
    expect(screen.getAllByText("To pole jest wymagane").length).toBeGreaterThan(
      0,
    );
  });
});
