import { render, screen } from "@testing-library/react";

import LoaderMessage from "@/components/Layout/Footer/ContactForm/ContactFormContent/LoaderMessage/LoaderMessage";

describe("LoaderMessage component", () => {
  it("renders a named status region with the spinner when submitting is true", () => {
    render(<LoaderMessage submitting />);

    const status = screen.getByRole("status", { name: "Wysyłanie..." });

    expect(status).toBeInTheDocument();
    // The spinner is decorative and has no role, so it is found by test id.
    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("does not render the status region when submitting is false", () => {
    render(<LoaderMessage submitting={false} />);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
