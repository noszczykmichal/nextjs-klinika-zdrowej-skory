import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PortableTextBlock } from "next-sanity";

import AnimatedArticle from "@/components/ui/custom/AnimatedArticle/AnimatedArticle";
import { mockListItem } from "@/test-utils/mockData";
import { BasicEntityReference, ResourceType } from "@/types/types";

vi.mock("next-reveal", () => ({
  RevealWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

// CategoryResourceList has its own test; the stub only shows it was rendered.
vi.mock(
  "@/components/ui/custom/AnimatedArticle/CategoryResourceList/CategoryResourceList",
  () => ({
    default: ({ resourceType }: { resourceType: ResourceType }) => (
      <section>Lista: {resourceType}</section>
    ),
  }),
);

// Radix Select relies on browser APIs that jsdom doesn't implement.
beforeAll(() => {
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
  Element.prototype.scrollIntoView = () => {};
});

const articleContent: PortableTextBlock[] = [
  {
    _type: "block",
    _key: "p1",
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: "s1",
        text: "Mezoterapia poprawia nawilżenie skóry.",
        marks: [],
      },
    ],
  },
];

const availableTrainings: BasicEntityReference[] = [
  { _id: "t1", title: "Szkolenie z mezoterapii" },
  { _id: "t2", title: "Szkolenie z peelingów" },
];

const ENROLL_BUTTON = "Zapisz się na szkolenie";
const DIALOG_TITLE = "Zapis na szkolenie";

describe("AnimatedArticle component", () => {
  it("renders the article content", () => {
    render(<AnimatedArticle articleContent={articleContent} />);

    expect(screen.getByRole("article")).toHaveTextContent(
      "Mezoterapia poprawia nawilżenie skóry.",
    );
  });

  describe("resource list", () => {
    it("shows the category's resources with their type", () => {
      render(
        <AnimatedArticle
          articleContent={articleContent}
          categoryResources={[mockListItem]}
          resourceType="treatment"
        />,
      );

      expect(screen.getByText("Lista: treatment")).toBeInTheDocument();
    });

    it.each([
      ["there are no resources", [], "treatment"],
      ["resources are missing", undefined, "treatment"],
      ["the resource type is missing", [mockListItem], undefined],
    ] as const)("is hidden when %s", (_case, categoryResources, type) => {
      render(
        <AnimatedArticle
          articleContent={articleContent}
          categoryResources={
            categoryResources ? [...categoryResources] : undefined
          }
          resourceType={type}
        />,
      );

      expect(screen.queryByText(/^Lista:/)).not.toBeInTheDocument();
    });
  });

  describe("course enrollment", () => {
    it.each([
      ["a training category page", "training", false],
      ["a treatment detail page", "treatment", true],
      ["a page without a type", undefined, true],
    ] as const)(
      "has no enrollment button on %s",
      (_case, resourceType, isDetailPage) => {
        render(
          <AnimatedArticle
            articleContent={articleContent}
            resourceType={resourceType}
            isDetailPage={isDetailPage}
          />,
        );

        expect(
          screen.queryByRole("button", { name: ENROLL_BUTTON }),
        ).not.toBeInTheDocument();
      },
    );

    describe("on a training detail page", () => {
      beforeEach(() => {
        vi.stubGlobal(
          "fetch",
          vi.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({ ok: true }),
          } as Response),
        );
      });

      afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
      });

      it("lets a visitor enroll and closes the dialog after the success message", async () => {
        // No pauses between actions, so userEvent never waits on a timer.
        const user = userEvent.setup({ delay: null });

        render(
          <AnimatedArticle
            articleContent={articleContent}
            resourceType="training"
            isDetailPage
            availableTrainings={availableTrainings}
          />,
        );

        expect(
          screen.queryByRole("dialog", { name: DIALOG_TITLE }),
        ).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: ENROLL_BUTTON }));

        const dialog = screen.getByRole("dialog", { name: DIALOG_TITLE });
        const form = within(dialog);

        await user.type(form.getByLabelText("Imię"), "Anna");
        await user.type(form.getByLabelText("Nazwisko"), "Kowalska");
        await user.type(form.getByLabelText("Email"), "anna@example.com");
        await user.type(form.getByLabelText("Telefon"), "123456789");
        // Open the select and pick the second training with the keyboard.
        await user.tab();
        expect(
          form.getByRole("combobox", {
            name: "Wybierz interesujące Cię szkolenie",
          }),
        ).toHaveFocus();
        await user.keyboard("{Enter}");
        await waitFor(() =>
          expect(
            screen.getByRole("option", { name: "Szkolenie z mezoterapii" }),
          ).toHaveFocus(),
        );
        await user.keyboard("{ArrowDown}");
        await waitFor(() =>
          expect(
            screen.getByRole("option", { name: "Szkolenie z peelingów" }),
          ).toHaveFocus(),
        );
        await user.keyboard("{Enter}");
        await user.click(form.getByRole("checkbox"));

        // The dialog closes on timers after a successful submit. Fake them so
        // the test can step through, but let the clock follow real time so
        // Testing Library's own short waits still finish.
        vi.useFakeTimers({
          toFake: ["setTimeout", "clearTimeout"],
          shouldAdvanceTime: true,
        });
        await user.click(form.getByRole("button", { name: "Wyślij" }));

        expect(
          await form.findByRole("status", { name: "Wiadomość wysłana!" }),
        ).toBeInTheDocument();
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(
          JSON.parse(vi.mocked(fetch).mock.calls[0][1]!.body as string),
        ).toMatchObject({ selected_training: "Szkolenie z peelingów" });

        // Still open while the success message is shown...
        act(() => vi.advanceTimersByTime(4000));
        expect(
          screen.getByRole("dialog", { name: DIALOG_TITLE }),
        ).toBeInTheDocument();

        // ...and closed once the form has reset.
        act(() => vi.advanceTimersByTime(100));
        expect(
          screen.queryByRole("dialog", { name: DIALOG_TITLE }),
        ).not.toBeInTheDocument();
      });

      it("lets a visitor close the dialog without enrolling", async () => {
        const user = userEvent.setup();

        render(
          <AnimatedArticle
            articleContent={articleContent}
            resourceType="training"
            isDetailPage
            availableTrainings={availableTrainings}
          />,
        );

        await user.click(screen.getByRole("button", { name: ENROLL_BUTTON }));
        const dialog = screen.getByRole("dialog", { name: DIALOG_TITLE });

        await user.click(
          within(dialog).getByRole("button", { name: "Zamknij" }),
        );

        expect(
          screen.queryByRole("dialog", { name: DIALOG_TITLE }),
        ).not.toBeInTheDocument();
        expect(fetch).not.toHaveBeenCalled();
      });
    });
  });
});
