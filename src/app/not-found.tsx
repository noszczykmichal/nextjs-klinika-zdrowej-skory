"use client";
import dynamic from "next/dynamic";

const Countdown = dynamic(
  () => import("@/components/ui/custom/Countdown/Countdown"),
  { ssr: false },
);

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full justify-center px-6.25 md:px-10.5">
      <section className="flex w-full max-w-325 flex-col items-center gap-y-5 pb-17.5 lg:pb-25">
        <h1 className="text-(length:--font-size-h2)">Przykro nam...</h1>
        <p>Strona nie został znaleziona.</p>
        <p>Przekierowanie do strony głównej za:</p>
        <Countdown />
      </section>
    </main>
  );
}
