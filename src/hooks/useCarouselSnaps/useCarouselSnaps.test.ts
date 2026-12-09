import { act, renderHook } from "@testing-library/react";

import { CarouselApi } from "@/components/ui/carousel";
import { useCarouselSnaps } from "@/hooks/useCarouselSnaps/useCarouselSnaps";

type Listener = () => void;

// A small stand-in for the Embla API: just the methods the hook uses, plus
// helpers to move the carousel and fire events like Embla would.
function createFakeApi({ snaps = 3, selected = 0 } = {}) {
  const listeners = new Map<string, Set<Listener>>();
  const state = { snaps, selected };

  const api = {
    scrollSnapList: () => Array.from({ length: state.snaps }, (_, i) => i),
    selectedScrollSnap: () => state.selected,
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

  const emit = (event: string) =>
    listeners.get(event)?.forEach((listener) => listener());

  return {
    api: api as unknown as CarouselApi,
    select(index: number) {
      state.selected = index;
      emit("select");
    },
    reInit(newSnaps: number) {
      state.snaps = newSnaps;
      emit("reInit");
    },
    listenerCount: () =>
      [...listeners.values()].reduce((sum, set) => sum + set.size, 0),
  };
}

describe("useCarouselSnaps", () => {
  it("returns no slides while the carousel isn't ready", () => {
    const { result } = renderHook(() => useCarouselSnaps(undefined));

    expect(result.current).toEqual({ count: 0, current: 0 });
  });

  it("reads the number of slides and the selected one from the carousel", () => {
    const { api } = createFakeApi({ snaps: 3, selected: 1 });

    const { result } = renderHook(() => useCarouselSnaps(api));

    expect(result.current).toEqual({ count: 3, current: 1 });
  });

  it("uses Embla's 0-based index for the first slide", () => {
    const { api } = createFakeApi({ snaps: 3, selected: 0 });

    const { result } = renderHook(() => useCarouselSnaps(api));

    expect(result.current.current).toBe(0);
  });

  it("updates when another slide is selected", () => {
    const fake = createFakeApi({ snaps: 3, selected: 0 });
    const { result } = renderHook(() => useCarouselSnaps(fake.api));

    act(() => fake.select(2));

    expect(result.current.current).toBe(2);
  });

  it("updates the slide count when the carousel re-initialises", () => {
    const fake = createFakeApi({ snaps: 3 });
    const { result } = renderHook(() => useCarouselSnaps(fake.api));

    act(() => fake.reInit(1));

    expect(result.current.count).toBe(1);
  });

  it("starts listening once the carousel becomes ready", () => {
    const fake = createFakeApi({ snaps: 3, selected: 2 });
    const { result, rerender } = renderHook(
      ({ api }: { api: CarouselApi }) => useCarouselSnaps(api),
      { initialProps: { api: undefined as CarouselApi } },
    );

    rerender({ api: fake.api });

    expect(result.current).toEqual({ count: 3, current: 2 });
  });

  it("stops listening on unmount", () => {
    const fake = createFakeApi();
    const { unmount } = renderHook(() => useCarouselSnaps(fake.api));

    expect(fake.listenerCount()).toBeGreaterThan(0);
    unmount();

    expect(fake.listenerCount()).toBe(0);
  });
});
