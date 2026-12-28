import { useState } from "react";
import { BRAND_USPS } from "../data/smashbunData";

export function AboutPage() {
  const [selectedUsp, setSelectedUsp] = useState(0);

  return (
    <section className="flex h-full w-full flex-col justify-start overflow-y-auto px-4 pb-24 pt-20 sm:px-6 md:pb-8 md:pt-24 lg:justify-center lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Pure Minimalist Brand Story */}
          <div className="animate-slide-left lg:col-span-5">
            <img
              src="/images/logo-atelier.png"
              alt="Atelier Bun Logo"
              className="mb-4 h-16 w-auto object-contain transition-transform duration-300 hover:-rotate-2 hover:scale-105 sm:mb-5 sm:h-20 lg:h-24"
            />
            <h2 className="menu-title-shadow font-condensed text-4xl uppercase tracking-wide text-[#3B1A08] sm:text-5xl lg:text-6xl">
              ABOUT ATELIER BUN
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B442A] sm:mt-5 sm:text-base">
              Atelier Bun crafts authentic smash burgers pressed on a blazing 250°C griddle for
              caramelized <em className="italic text-[#3B1A08]">crispy lace edges</em> and a tender,
              juicy center.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6B442A] sm:text-base">
              Layered with melted cheddar cheese, butter-toasted homemade brioche buns, and our
              signature house sauce—every burger is made fresh to order.
            </p>
          </div>

          {/* Right: Staggered Interactive Hairline USP List */}
          <div className="border-t border-[#3B1A08]/10 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="animate-fade-up font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#6B442A]/75">
              WHY ATELIER BUN
            </p>

            <div className="mt-3 divide-y divide-[#3B1A08]/10 sm:mt-4">
              {BRAND_USPS.map((usp, idx) => {
                const isSelected = selectedUsp === idx;
                return (
                  <button
                    key={usp.id}
                    type="button"
                    onClick={() => setSelectedUsp(idx)}
                    style={{ animationDelay: `${(idx + 1) * 80}ms` }}
                    className={`animate-fade-up group flex w-full cursor-pointer items-start gap-4 rounded-2xl px-3 py-3.5 text-left transition-all duration-300 active:scale-[0.99] sm:gap-5 sm:px-4 sm:py-4 ${
                      isSelected
                        ? "bg-[#FDE7CE]/75 shadow-xs"
                        : "hover:translate-x-1 hover:bg-[#FDE7CE]/30"
                    }`}
                  >
                    <span
                      className={`font-condensed text-2xl tracking-wider transition-colors duration-300 sm:text-3xl ${
                        isSelected
                          ? "text-[#E85D2A]"
                          : "text-[#3B1A08]/25 group-hover:text-[#E85D2A]/70"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-sm font-bold text-[#3B1A08] sm:text-lg">
                        {usp.title}
                      </h3>
                      <p
                        key={isSelected ? "detail" : "desc"}
                        className="animate-fade-up mt-1 text-xs leading-relaxed text-[#6B442A] sm:text-sm"
                      >
                        {isSelected ? usp.detail : usp.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
