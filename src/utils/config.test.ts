import { contactFormConfig, enrollmentFormConfig } from "@/utils/config";
import { FormValues } from "@/types/types";

const REQUIRED = "To pole jest wymagane";

const validatorFor = (name: keyof FormValues) => {
  const field = [...contactFormConfig, ...enrollmentFormConfig].find(
    (f) => f.name === name,
  );
  if (!field) throw new Error(`No field config for ${name}`);
  return field.validator;
};

describe("form field validators", () => {
  describe("full_name", () => {
    const validate = validatorFor("full_name");

    it.each(["Ewa Woś", "Anna Kowalska", "  Ewa Woś  "])(
      "accepts %j",
      (value) => {
        expect(validate(value)).toBeUndefined();
      },
    );

    it.each(["", "   ", "Ewa", " Ewa ", undefined, null, 1234])(
      "rejects %j",
      (value) => {
        expect(validate(value)).toBe(REQUIRED);
      },
    );
  });

  describe.each(["name", "surname"] as const)("%s", (name) => {
    const validate = validatorFor(name);

    it.each(["Ola", "Woś", "Kowalska", "  Ewa  "])("accepts %j", (value) => {
      expect(validate(value)).toBeUndefined();
    });

    it.each(["", "   ", "Ab", " Ab ", undefined, null, 123])(
      "rejects %j",
      (value) => {
        expect(validate(value)).toBe(REQUIRED);
      },
    );
  });

  describe("message", () => {
    const validate = validatorFor("message");

    it("accepts a message of at least 4 characters", () => {
      expect(validate("Dzień dobry")).toBeUndefined();
    });

    it.each(["", "   ", "abc", undefined])("rejects %j", (value) => {
      expect(validate(value)).toBe("Proszę wpisać wiadomość");
    });
  });

  describe("email", () => {
    const validate = validatorFor("email");

    it.each(["anna@example.com", "  anna@example.com  "])(
      "accepts %j",
      (value) => {
        expect(validate(value)).toBeUndefined();
      },
    );

    it.each(["", "   ", undefined])("requires a value: %j", (value) => {
      expect(validate(value)).toBe(REQUIRED);
    });

    it.each(["anna", "anna@", "anna@example", "@example.com"])(
      "rejects malformed %j",
      (value) => {
        expect(validate(value)).toBe("Proszę wprowadzić poprawny email");
      },
    );
  });

  describe("tel", () => {
    const validate = validatorFor("tel");
    const FORMAT =
      "Podaj od 9 do 12 cyfr bez spacji, np. 123456789 lub +48123456789";

    it.each([
      "123456789", // 9 digits, local number
      " 123456789 ", // surrounding whitespace is trimmed
      "1234567890", // 10 digits
      "48123456789", // 11 digits, country code without +
      "+48123456789", // 11 digits, country code with +
      "+380123456789", // 12 digits, 3-digit country code
    ])("accepts %j", (value) => {
      expect(validate(value)).toBeUndefined();
    });

    it.each(["", "   ", undefined])("requires a value: %j", (value) => {
      expect(validate(value)).toBe(REQUIRED);
    });

    it.each([
      "12345678", // 8 digits, too short
      "+12345678", // 8 digits with +, too short
      "1234567890123", // 13 digits, too long
      "123 456 789", // spaces
      "12345678a", // letters
      "48+123456789", // + not at the start
      "-12345678", // minus sign
      "1234,5678", // decimal comma
      "1234.5678", // decimal point
    ])("rejects %j", (value) => {
      expect(validate(value)).toBe(FORMAT);
    });
  });

  describe("selected_training", () => {
    const validate = validatorFor("selected_training");

    it("accepts a chosen training", () => {
      expect(validate("Szkolenie z mezoterapii")).toBeUndefined();
    });

    it.each(["", "   ", undefined])("rejects %j", (value) => {
      expect(validate(value)).toBe(REQUIRED);
    });
  });

  describe("privacy_policy", () => {
    const validate = validatorFor("privacy_policy");

    it("accepts consent", () => {
      expect(validate(true)).toBeUndefined();
    });

    it.each([false, undefined, "true"])("rejects %j", (value) => {
      expect(validate(value)).toBe(REQUIRED);
    });
  });
});

describe("form configs", () => {
  it("builds the contact form from the expected fields in order", () => {
    expect(contactFormConfig.map((f) => f.name)).toEqual([
      "full_name",
      "email",
      "tel",
      "message",
    ]);
  });

  it("builds the enrollment form from the expected fields in order", () => {
    expect(enrollmentFormConfig.map((f) => f.name)).toEqual([
      "name",
      "surname",
      "email",
      "tel",
      "selected_training",
      "privacy_policy",
    ]);
  });
});
