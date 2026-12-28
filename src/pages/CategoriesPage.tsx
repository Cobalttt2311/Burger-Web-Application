import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { POPULAR_CATEGORIES } from "../data/smashbunData";

export function CategoriesPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = POPULAR_CATEGORIES[activeIdx];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + POPULAR_CATEGORIES.length) % POPULAR_CATEGORIES.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % POPULAR_CATEGORIES.length);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section className="relative flex h-full w-full flex-col justify-between overflow-y-auto px-4 pb-24 pt-20 sm:px-6 md:overflow-hidden md:pb-8 md:pt-24 lg:px-8">
      {/* Subtle Diagonal Warm Accent Swoosh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[120%] w-[75%] -skew-x-12 bg-gradient-to-b from-[#FDE7CE]/65 via-[#FDE7CE]/35 to-transparent md:w-[52%]"
      />

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-6xl flex-col justify-between gap-6">
        {/* Main Minimalist Showcase */}
        <div className="grid flex-1 grid-cols-1 items-center gap-6 text-center md:grid-cols-12 md:gap-12 md:text-left">
          <div className="flex items-center justify-center md:col-span-5">
            <div
              key={current.id}
              onClick={handleNext}
              title="Click to browse next category"
              className="animate-dish-swap flex h-44 cursor-pointer items-center justify-center sm:h-64 md:h-80 lg:h-96"
            >
              <img
                src={current.image}
                alt={current.shortLabel}
                className="animate-float max-h-full w-auto max-w-[240px] object-contain drop-shadow-[0_24px_30px_rgba(59,26,8,0.22)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:max-w-[320px] md:max-w-[400px]"
              />
            </div>
          </div>

          <div key={`copy-${current.id}`} className="md:col-span-7">
            <h2 className="animate-slide-right leading-[0.95]">
              <span className="block font-display text-2xl font-medium uppercase tracking-wide text-[#6B442A]/75 sm:text-4xl md:text-5xl">
                {current.titleTop}
              </span>
              <span className="menu-title-shadow block font-condensed text-4xl uppercase tracking-wide text-[#3B1A08] sm:text-6xl lg:text-7xl">
                {current.titleBottom}
              </span>
            </h2>

            <p
              className="animate-fade-up mx-auto mt-3 max-w-lg text-xs leading-relaxed text-[#6B442A] sm:mt-5 sm:text-base md:mx-0"
              style={{ animationDelay: "120ms" }}
            >
              {current.description}
            </p>
          </div>
        </div>

        {/* Bottom Minimalist Floating Transparent Thumbnails */}
        <div
          className="animate-fade-up flex items-center justify-center gap-2 pt-2 sm:gap-6 md:gap-8"
          style={{ animationDelay: "180ms" }}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous category"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6B442A] transition-all hover:scale-110 hover:bg-[#FDE7CE] hover:text-[#3B1A08] active:scale-95 sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-4 overflow-x-auto px-2 py-2 sm:gap-8 md:gap-10">
            {POPULAR_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="group flex shrink-0 cursor-pointer flex-col items-center text-center transition-all duration-300 active:scale-95"
                >
                  <div className="flex h-12 w-12 items-center justify-center sm:h-16 sm:w-16 md:h-20 md:w-20">
                    <img
                      src={cat.image}
                      alt={cat.shortLabel}
                      className={`max-h-full max-w-full object-contain transition-all duration-300 ${
                        isActive
                          ? "-translate-y-1 scale-115 drop-shadow-[0_12px_18px_rgba(232,93,42,0.34)]"
                          : "opacity-55 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-1.5 font-display text-[10px] font-bold transition-colors sm:mt-2 sm:text-[11px] ${
                      isActive ? "text-[#E85D2A]" : "text-[#6B442A]/65 group-hover:text-[#3B1A08]"
                    }`}
                  >
                    {cat.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next category"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6B442A] transition-all hover:scale-110 hover:bg-[#FDE7CE] hover:text-[#3B1A08] active:scale-95 sm:h-9 sm:w-9"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
