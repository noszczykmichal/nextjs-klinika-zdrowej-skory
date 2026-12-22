import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ResponsiveCarousel } from "@/components/HomePage/FeaturedPostsArticle/ResponsiveCarousel/ResponsiveCarousel";
import { mockListItem } from "@/test-utils/mockData";
import { ListItemData } from "@/types/types";

// jsdom has no layout, so real Embla can't measure slides or scroll. These
// fakes stand in for Embla and its autoplay plugin; the Carousel component,
// the useCarouselSnaps hook and the post cards are the real ones.
const embla = vi.hoisted(() => {
  type Listener = () => void;
  const listeners = new Map<string, Set<Listener>>();
  const state = { snaps: 3, selected: 0, playing: true };

  const emit = (event: string) =>
    listeners.get(event)?.forEach((listener) => listener());

  const api = {
    scrollSnapList: () => Array.from({ length: state.snaps }, (_, i) => i),
    selectedScrollSnap: () => state.selected,
    canScrollPrev: () => true,
    canScrollNext: () => true,
    scrollPrev: () => {},
    scrollNext: () => {},
    scrollTo: vi.fn((index: number) => {
      state.selected = index;
      emit("select");
    }),
    on(event: string, listener: Listener) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(listener);
      return api;
    },
    off(event: string, listener: Listener) {
      listeners.get(event)?.delete(listener);
      return api;
    },
  };

  // Like Embla, emit the event first and update isPlaying() after it.
  const autoplay = {
    isPlaying: () => state.playing,
    play: vi.fn(() => {
      if (!state.playing) emit("autoplay:play");
      state.playing = true;
    }),
    stop: vi.fn(() => {
      if (!state.playing) return;
      emit("autoplay:stop");
      state.playing = false;
    }),
  };

  return {
    api,
    autoplay,
    emit,
    reset() {
      listeners.clear();
      Object.assign(state, { snaps: 3, selected: 0, playing: true });
    },
    // What Embla does when a visitor swipes to another slide.
    swipeTo(index: number) {
      autoplay.stop();
      state.selected = index;
      emit("select");
    },
  };
});

vi.mock("embla-carousel-react", () => ({
  default: () => [() => {}, embla.api],
}));

vi.mock("embla-carousel-autoplay", () => ({
  default: vi.fn(() => embla.autoplay),
}));

// The fixture's image reference isn't a real Sanity asset id.
vi.mock("@/utils/clientSideUtils", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/utils/clientSideUtils")>()),
  urlFor: () => ({
    fit: () => ({ url: () => "https://cdn.sanity.io/images/test.jpg" }),
  }),
}));

const posts: ListItemData[] = [
  mockListItem,
  { ...mockListItem, _id: "2", title: "Peeling kawitacyjny" },
  { ...mockListItem, _id: "3", title: "Oczyszczanie wodorowe" },
];

const PAUSE = "Zatrzymaj automatyczne przewijanie";
const RESUME = "Wznów automatyczne przewijanie";

const dot = (slide: number) =>
  screen.getByRole("button", { name: `Przejdź do slajdu ${slide}` });

const activeDots = () =>
  screen
    .getAllByRole("button", { name: /^Przejdź do slajdu/ })
    .filter((button) => button.getAttribute("aria-current") === "true");

const mockReducedMotion = (matches: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({ matches, media: query }));

describe("ResponsiveCarousel component", () => {
  beforeEach(() => {
    embla.reset();
    vi.clearAllMocks();
    mockReducedMotion(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders every post", () => {
    render(<ResponsiveCarousel posts={posts} />);

    expect(
      screen.getByRole("link", { name: "Więcej: Mezoterapia igłowa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Więcej: Peeling kawitacyjny" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Więcej: Oczyszczanie wodorowe" }),
    ).toBeInTheDocument();
  });

  it("positions each post image using its hotspot from Sanity", () => {
    const postsWithHotspot: ListItemData[] = [
      {
        ...posts[0],
        mainImage: {
          asset: { _ref: "test-image", _type: "reference" },
          hotspot: { x: 0.5, y: 0.2, width: 0.3, height: 0.3 },
        },
      },
      ...posts.slice(1),
    ];

    render(<ResponsiveCarousel posts={postsWithHotspot} />);

    expect(
      screen
        .getAllByRole("img", { name: mockListItem.altForMainImage })
        .map((image) => image.style.objectPosition),
    ).toEqual(["50% 20%", "", ""]);
  });

  describe("slide dots", () => {
    it("shows one dot per slide, numbered from 1", () => {
      render(<ResponsiveCarousel posts={posts} />);

      expect(
        screen
          .getAllByRole("button", { name: /^Przejdź do slajdu/ })
          .map((button) => button.getAttribute("aria-label")),
      ).toEqual([
        "Przejdź do slajdu 1",
        "Przejdź do slajdu 2",
        "Przejdź do slajdu 3",
      ]);
    });

    it("marks only the first dot as current on the first slide", () => {
      render(<ResponsiveCarousel posts={posts} />);

      expect(activeDots()).toEqual([dot(1)]);
    });

    it("follows the carousel to the last slide", () => {
      render(<ResponsiveCarousel posts={posts} />);

      act(() => embla.swipeTo(2));

      expect(activeDots()).toEqual([dot(3)]);
    });

    it("scrolls to the chosen slide and stops autoplay", async () => {
      const user = userEvent.setup();
      render(<ResponsiveCarousel posts={posts} />);

      await user.click(dot(2));

      expect(embla.api.scrollTo).toHaveBeenCalledWith(1, false);
      expect(activeDots()).toEqual([dot(2)]);
      expect(screen.getByRole("button", { name: RESUME })).toBeInTheDocument();
    });

    it("jumps without animation when the visitor prefers reduced motion", async () => {
      mockReducedMotion(true);
      const user = userEvent.setup();
      render(<ResponsiveCarousel posts={posts} />);

      await user.click(dot(3));

      expect(embla.api.scrollTo).toHaveBeenCalledWith(2, true);
    });
  });

  describe("autoplay", () => {
    it("can be paused and resumed", async () => {
      const user = userEvent.setup();
      render(<ResponsiveCarousel posts={posts} />);

      await user.click(screen.getByRole("button", { name: PAUSE }));

      expect(embla.autoplay.stop).toHaveBeenCalledTimes(1);

      await user.click(screen.getByRole("button", { name: RESUME }));

      expect(embla.autoplay.play).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("button", { name: PAUSE })).toBeInTheDocument();
    });

    it("shows as paused after the visitor swipes", () => {
      render(<ResponsiveCarousel posts={posts} />);

      act(() => embla.swipeTo(1));

      expect(screen.getByRole("button", { name: RESUME })).toBeInTheDocument();
      expect(embla.autoplay.play).not.toHaveBeenCalled();
    });

    it("is turned off for visitors who prefer reduced motion", async () => {
      const { default: Autoplay } = await import("embla-carousel-autoplay");

      render(<ResponsiveCarousel posts={posts} />);

      expect(Autoplay).toHaveBeenCalledWith(
        expect.objectContaining({
          breakpoints: {
            "(prefers-reduced-motion: reduce)": { active: false },
          },
        }),
      );
    });
  });
});
