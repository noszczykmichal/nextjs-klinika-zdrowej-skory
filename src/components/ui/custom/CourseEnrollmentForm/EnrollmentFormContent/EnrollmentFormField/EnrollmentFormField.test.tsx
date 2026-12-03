import { fireEvent, render, screen } from "@testing-library/react";
import { Form } from "react-final-form";

import EnrollmentFormField from "@/components/ui/custom/CourseEnrollmentForm/EnrollmentFormContent/EnrollmentFormField/EnrollmentFormField";
import { enrollmentFormConfig } from "@/utils/config";
import { BasicEntityReference, FormValues } from "@/types/types";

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

const renderField = (name: keyof FormValues) => {
  const fieldData = enrollmentFormConfig.find((field) => field.name === name)!;

  render(
    <Form
      onSubmit={vi.fn()}
      render={({ handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <EnrollmentFormField
            fieldData={fieldData}
            availableTrainings={availableTrainings}
          />
        </form>
      )}
    />,
  );
};

describe("EnrollmentFormField component", () => {
  describe("text input", () => {
    it("renders an input labelled and with a placeholder from the config", () => {
      renderField("email");

      const input = screen.getByLabelText("Email");

      expect(input).toHaveAttribute("type", "email");
      expect(input).toHaveAttribute("placeholder", "Email");
    });

    it("shows the validation error only after the field has been touched", () => {
      renderField("name");

      expect(
        screen.queryByText("To pole jest wymagane"),
      ).not.toBeInTheDocument();

      const input = screen.getByLabelText("Imię");
      fireEvent.focus(input);
      fireEvent.blur(input);

      expect(screen.getByText("To pole jest wymagane")).toBeInTheDocument();
    });

    it("does not show an error once a valid value is entered", () => {
      renderField("tel");

      const input = screen.getByLabelText("Telefon");
      fireEvent.change(input, { target: { value: "123456789" } });
      fireEvent.blur(input);

      expect(
        screen.queryByText(/To pole jest wymagane|Podaj od 9 do 12 cyfr/),
      ).toBeNull();
    });
  });

  describe("privacy policy checkbox", () => {
    it("renders a labelled checkbox with a link to the privacy policy", () => {
      renderField("privacy_policy");

      const checkbox = screen.getByRole("checkbox", {
        name: /Zapoznałem\/am się z polityką prywatności/,
      });
      const link = screen.getByRole("link", { name: "polityką prywatności" });

      expect(checkbox).not.toBeChecked();
      expect(link).toHaveAttribute("href", "/polityka-prywatnosci");
    });

    it("toggles when clicked", () => {
      renderField("privacy_policy");

      const checkbox = screen.getByRole("checkbox");
      fireEvent.click(checkbox);

      expect(checkbox).toBeChecked();
    });
  });

  describe("training select", () => {
    it("renders a combobox labelled from the config with a placeholder", () => {
      renderField("selected_training");

      const combobox = screen.getByRole("combobox", {
        name: "Wybierz interesujące Cię szkolenie",
      });

      expect(combobox).toHaveTextContent("Wybierz szkolenie z listy");
      expect(combobox).toHaveClass("text-gray-500");
    });

    it("lists the available trainings and shows the chosen one", () => {
      renderField("selected_training");

      const combobox = screen.getByRole("combobox");
      fireEvent.keyDown(combobox, { key: "Enter" });

      const options = screen.getAllByRole("option");
      expect(options.map((option) => option.textContent)).toEqual(
        availableTrainings.map((training) => training.title),
      );

      fireEvent.keyDown(
        screen.getByRole("option", { name: "Szkolenie z peelingów" }),
        { key: "Enter" },
      );

      expect(combobox).toHaveTextContent("Szkolenie z peelingów");
      expect(combobox).toHaveClass("text-black");
      expect(combobox).not.toHaveClass("text-gray-500");
    });
  });
});
