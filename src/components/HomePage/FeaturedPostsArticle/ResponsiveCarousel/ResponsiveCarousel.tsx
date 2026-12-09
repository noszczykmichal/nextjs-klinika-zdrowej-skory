"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Pause, Play } from "lucide-react";

import { Carousel, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { ListItemData } from "@/types/types";
import FeaturedPostsList from "@/components/HomePage/FeaturedPostsArticle/ResponsiveCarousel/FeaturedPostsList/FeaturedPostsList";
import { useCarouselSnaps } from "@/hooks/useCarouselSnaps/useCarouselSnaps";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

interface ResponsiveCarouselProps {
  posts: ListItemData[];
}

export function ResponsiveCarousel({ posts }: ResponsiveCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  // Embla reads the media query itself, so users who prefer reduced motion
  // get no autoplay without a separate carousel or a hook.
  const [autoplay] = useState(() =>
    Autoplay({
      delay: 5000,
      stopOnInteraction: true,
      breakpoints: { [REDUCED_MOTION]: { active: false } },
    }),
  );
  const { count, current } = useCarouselSnaps(api);

  // Swiping, focusing a slide or using the controls stops autoplay through
  // Embla's own events; the pause button follows them.
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};
      api
        .on("autoplay:play", onChange)
        .on("autoplay:stop", onChange)
        .on("reInit", onChange);
      return () => {
        api
          .off("autoplay:play", onChange)
          .off("autoplay:stop", onChange)
          .off("reInit", onChange);
      };
    },
    [api],
  );
  const isPlaying = useSyncExternalStore(
    subscribe,
    () => autoplay.isPlaying(),
    () => true,
  );

  const togglePlay = () => {
    if (isPlaying) {
      autoplay.stop();
    } else {
      autoplay.play();
    }
  };

  const goToSlide = (index: number) => () => {
    autoplay.stop();
    api?.scrollTo(index, window.matchMedia(REDUCED_MOTION).matches);
  };

  return (
    <div className="flex flex-col items-center gap-12.5">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
        }}
        plugins={[autoplay]}
        className="w-full"
      >
        <FeaturedPostsList posts={posts} />
      </Carousel>
      {/* All posts fit on lg, so there is nothing to scroll or pause there. */}
      <div className="flex items-center py-2 lg:invisible">
        <button
          type="button"
          aria-label={
            isPlaying
              ? "Zatrzymaj automatyczne przewijanie"
              : "Wznów automatyczne przewijanie"
          }
          className="text-black-100 mr-2 flex size-6 cursor-pointer items-center justify-center rounded-full motion-reduce:hidden"
          onClick={togglePlay}
        >
          {isPlaying ? (
            <Pause aria-hidden className="size-3.5 fill-current" />
          ) : (
            <Play aria-hidden className="size-3.5 fill-current" />
          )}
        </button>
        {Array.from({ length: count }).map((_slide, index) => (
          <button
            type="button"
            aria-label={`Przejdź do slajdu ${index + 1}`}
            aria-current={current === index ? "true" : undefined}
            className="group flex size-6 cursor-pointer items-center justify-center rounded-full"
            key={index}
            onClick={goToSlide(index)}
          >
            <span
              className={cn(
                "size-2.5 rounded-full transition-colors",
                current === index
                  ? "bg-black-100"
                  : "group-hover:bg-black-100/60 bg-gray-100",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
