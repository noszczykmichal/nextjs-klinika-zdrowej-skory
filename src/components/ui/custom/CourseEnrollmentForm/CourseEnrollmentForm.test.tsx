import { fireEvent, render, screen } from "@testing-library/react";

import CourseEnrollmentForm from "@/components/ui/custom/CourseEnrollmentForm/CourseEnrollmentForm";
import { BasicEntityReference } from "@/types/types";

// Radix Select relies on browser APIs that jsdom doesn't implement.
beforeAll(() => {
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
  Element.prototype.scrollIntoView = () => {};
});

const availableTrainings: BasicEntityReference[] = [
  { _id: "t1", title: "Szkolenie z mezoterapii" },
  { _id: "t2", title: "Szkolenie z peelingów" },
];

const validValues = {
  name: "Anna",
  surname: "Kowalska",
  email: "anna@example.com",
  tel: "123456789",
  selected_training: "Szkolenie z peelingów",
  privacy_policy: true,
};

const POLISH_ERROR = "Błąd: Nie udało się wysłać zgłoszenia";

const mockFetchResponse = (status: number, body: unknown) =>
  vi.mocked(fetch).mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response);

const selectTraining = (title: string) => {
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
  fireEvent.keyDown(screen.getByRole("option", { name: title }), {
    key: "Enter",
  });
};

const fillAndSubmit = () => {
  fireEvent.change(screen.getByLabelText("Imię"), {
    target: { value: validValues.name },
  });
  fireEvent.change(screen.getByLabelText("Nazwisko"), {
    target: { value: validValues.surname },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: validValues.email },
  });
  fireEvent.change(screen.getByLabelText("Telefon"), {
    target: { value: validValues.tel },
  });
  selectTraining(validValues.selected_training);
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "Wyślij" }));
};

const findErrorAlert = () =>
  screen.findByRole("alert", { name: "Coś poszło nie tak..." });

describe("CourseEnrollmentForm component", () => {
  const onSubmitMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    // Failures are logged on purpose; keep the test output clean.
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <CourseEnrollmentForm
        availableTrainings={availableTrainings}
        onSubmit={onSubmitMock}
      />,
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("sends the enrollment data to Formspree and shows the success status", async () => {
    mockFetchResponse(200, { ok: true });

    fillAndSubmit();

    expect(
      await screen.findByRole("status", { name: "Wiadomość wysłana!" }),
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);

    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe("https://formspree.io/f/xnpaknye");
    expect(options).toMatchObject({ method: "POST" });
    expect(JSON.parse(options!.body as string)).toEqual(validValues);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the Polish error message when Formspree rejects the enrollment", async () => {
    mockFetchResponse(429, {});

    fillAndSubmit();

    expect(await findErrorAlert()).toHaveTextContent(POLISH_ERROR);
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
  });

  it("does not submit when required fields are empty, including the privacy policy consent", () => {
    fireEvent.click(screen.getByRole("button", { name: "Wyślij" }));

    expect(fetch).not.toHaveBeenCalled();
    // name, surname, email, tel, selected_training and privacy_policy
    expect(screen.getAllByText("To pole jest wymagane")).toHaveLength(6);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });
});
