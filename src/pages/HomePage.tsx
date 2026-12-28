import { ArrowDownRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { HERO_USP_STEPS } from "../data/smashbunData";

interface HomePageProps {
  onGoToMenu: () => void;
}

const HERO_SLIDES = [
  {
    word: "ATELIER BUN",
    image: "/images/double-cheese.webp",
    alt: "Atelier Bun Double Cheese Smash Burger with melted cheddar and toasted brioche bun",
    caption:
      "100% fresh beef patties smashed crisp on a 250°C griddle, layered with melted cheddar and warm homemade brioche buns.",
    uspIndex: 0,
  },
  {
    word: "CRISPY",
    image: "/images/crispy-chicken.webp",
    alt: "Crispy Chicken Brioche Burger with crunchy coleslaw and pickles",
    caption:
      "Golden seasoned crispy chicken fillet topped with creamy coleslaw, tangy pickles, and butter-toasted homemade brioche.",
    uspIndex: 1,
  },
  {
    word: "JUICY",
    image: "/images/jalapeno.webp",
    alt: "Spicy Jalapeño Smash Burger with melted cheddar and smoky mayo",
    caption:
      "Juicy smashed beef patty dripping with melted cheddar, fresh sliced jalapeños, and smoky spicy mayo.",
    uspIndex: 2,
  },
];

export function HomePage({ onGoToMenu }: HomePageProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = HERO_SLIDES[slideIdx];
  const activeUsp = HERO_USP_STEPS[current.uspIndex];

  const handlePrev = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () =>
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section className="flex h-full w-full flex-col justify-between overflow-y-auto pb-24 pt-20 md:overflow-hidden md:pb-8 md:pt-28">
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Centerpiece: Floating Transparent Burger Above Massive Ultra-Condensed Typography */}
        <div className="relative flex flex-1 flex-col items-center justify-center gap-2 sm:gap-3">
          <div
            key={`burger-${slideIdx}`}
            onClick={handleNext}
            title="Click for next burger"
            className="animate-burger-pop relative z-10 flex cursor-pointer items-center justify-center"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="animate-float w-44 object-contain drop-shadow-[0_24px_30px_rgba(59,26,8,0.38)] transition-transform duration-500 hover:-rotate-2 hover:scale-105 active:scale-95 sm:w-56 md:w-68 lg:w-76"
            />
          </div>

          <h1
            key={current.word}
            className={`animate-hero-word select-none whitespace-nowrap text-center font-condensed uppercase leading-[0.88] text-white/95 drop-shadow-[0_10px_24px_rgba(92,35,5,0.22)] ${
              current.word.length > 8
                ? "text-[16vw] sm:text-[105px] md:text-[135px] lg:text-[165px]"
                : "text-[21vw] sm:text-[120px] md:text-[150px] lg:text-[185px]"
            }`}
          >
            {current.word}
          </h1>
        </div>

        {/* Bottom Bar: Mobile Centered Stack -> Desktop Symmetric 3 Columns */}
        <div className="relative z-20 grid grid-cols-1 items-center gap-4 text-center md:grid-cols-3 md:items-end md:gap-5 md:text-left">
          <div key={`copy-${slideIdx}`} className="animate-slide-left">
            <p className="font-display text-[11px] font-bold uppercase tracking-widest text-white/85">
              {activeUsp.title}
            </p>
            <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-white/95 sm:text-sm md:mx-0">
              {current.caption}
            </p>
          </div>

          <div
            className="animate-fade-up flex justify-center"
            style={{ animationDelay: "120ms" }}
          >
            <button
              type="button"
              onClick={onGoToMenu}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#3B1A08] px-7 py-3 font-display text-sm font-bold text-[#FFF9F2] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2A1104] active:scale-95 sm:py-3.5"
            >
              <span>View Menu</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>

          <div
            className="animate-slide-right flex items-center justify-center gap-3 md:justify-end"
            style={{ animationDelay: "180ms" }}
          >
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.word}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show ${s.word}`}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === slideIdx
                      ? "w-6 bg-[#FFF9F2]"
                      : "w-2 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous burger slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/65 bg-white/15 text-white transition-all hover:scale-105 hover:bg-[#FFF9F2] hover:text-[#3B1A08] active:scale-95 sm:h-10 sm:w-10"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next burger slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/65 bg-white/15 text-white transition-all hover:scale-105 hover:bg-[#FFF9F2] hover:text-[#3B1A08] active:scale-95 sm:h-10 sm:w-10"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
