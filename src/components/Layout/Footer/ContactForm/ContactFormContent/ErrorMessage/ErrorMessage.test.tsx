import { render, screen } from "@testing-library/react";

import ErrorMessage from "@/components/Layout/Footer/ContactForm/ContactFormContent/ErrorMessage/ErrorMessage";

describe("ErrorMessage component", () => {
  const setErrorMock = vi.fn();
  const errorDataMock = {
    errorMessage: "Nie udało się wysłać wiadomości",
    hasError: true,
  };

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders a named alert with the error details when hasError is true", () => {
    render(
      <ErrorMessage setErrorHandler={setErrorMock} errorData={errorDataMock} />,
    );

    const alert = screen.getByRole("alert", { name: "Coś poszło nie tak..." });

    expect(alert).toHaveAccessibleDescription(
      "Błąd: Nie udało się wysłać wiadomości Spróbuj ponownie później lub skontaktuj się z nami telefonicznie.",
    );
  });

  it("clears hasError after 4 seconds, keeping the error message", () => {
    vi.useFakeTimers();

    render(
      <ErrorMessage setErrorHandler={setErrorMock} errorData={errorDataMock} />,
    );

    vi.advanceTimersByTime(3999);
    expect(setErrorMock).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(setErrorMock).toHaveBeenCalledTimes(1);

    const updater = setErrorMock.mock.calls[0][0];
    expect(updater(errorDataMock)).toEqual({
      errorMessage: "Nie udało się wysłać wiadomości",
      hasError: false,
    });
  });

  it("does not render the alert when hasError is false", () => {
    render(
      <ErrorMessage
        setErrorHandler={setErrorMock}
        errorData={{ ...errorDataMock, hasError: false }}
      />,
    );

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
