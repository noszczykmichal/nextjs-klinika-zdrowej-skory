import { render, screen } from "@testing-library/react";

import SuccessMessage from "@/components/Layout/Footer/ContactForm/ContactFormContent/SuccessMessage/SuccessMessage";

describe("SuccessMessage component", () => {
  it("renders a named status region when showSuccess is true", () => {
    render(<SuccessMessage showSuccess={true} />);

    const status = screen.getByRole("status", { name: "Wiadomość wysłana!" });

    expect(status).toBeInTheDocument();
    expect(status).toHaveAccessibleDescription("Dziękujemy za kontakt.");
  });

  it("does not render the status region when showSuccess is false", () => {
    render(<SuccessMessage showSuccess={false} />);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
