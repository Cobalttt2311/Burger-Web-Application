import { Flame, Utensils, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MENU_CATEGORIES, MENU_ITEMS, type CategoryId, type MenuItem } from "../data/smashbunData";

interface MenuPageProps {
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
}

function MenuRow({
  item,
  index,
  onPreview,
}: {
  item: MenuItem;
  index: number;
  onPreview: (item: MenuItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPreview(item)}
      style={{ animationDelay: `${index * 65}ms` }}
      className="animate-fade-up group flex w-full cursor-pointer items-center gap-3 rounded-2xl border-b border-[#3B1A08]/10 px-2 py-3 text-left transition-all duration-300 hover:border-transparent hover:bg-[#FDE7CE]/55 active:scale-[0.99] sm:gap-4 sm:px-2.5"
    >
      <div className="flex h-12 w-14 shrink-0 items-center justify-center sm:h-14 sm:w-16">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="max-h-full max-w-full object-contain drop-shadow-[0_6px_10px_rgba(59,26,8,0.16)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-115"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="truncate font-display text-sm font-bold text-[#3B1A08] transition-colors group-hover:text-[#E85D2A] sm:text-base">
            {item.name}
          </h3>

          <span className="hidden flex-1 border-b border-dotted border-[#3B1A08]/20 transition-colors group-hover:border-[#E85D2A]/40 xs:block sm:block" />

          <span className="ml-auto shrink-0 font-condensed text-lg tracking-wide text-[#E85D2A] transition-transform duration-300 group-hover:scale-105 sm:ml-0 sm:text-2xl">
            {item.price}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6B442A] sm:text-sm">
          {item.description}
        </p>
      </div>
    </button>
  );
}

export function MenuPage({ selectedCategory, onSelectCategory }: MenuPageProps) {
  const [previewItem, setPreviewItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewItem]);

  const showAll = selectedCategory === "all";
  const leftItems = showAll
    ? MENU_ITEMS.filter((i) => i.category === "signature-burgers")
    : MENU_ITEMS.filter((i) => i.category === selectedCategory);

  const rightItems = showAll
    ? MENU_ITEMS.filter((i) => i.category !== "signature-burgers")
    : [];

  return (
    <section className="flex h-full w-full flex-col overflow-hidden pb-24 pt-20 md:pb-8 md:pt-24">
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header */}
        <div className="animate-fade-up flex flex-col items-start justify-between gap-3 border-b border-[#3B1A08]/10 pb-3.5 md:flex-row md:items-end md:gap-4 md:pb-4">
          <div>
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#E85D2A] sm:text-[11px]">
              FULL MENU &amp; PRICING
            </p>
            <h2 className="menu-title-shadow mt-0.5 font-condensed text-3xl uppercase tracking-wide text-[#3B1A08] sm:text-5xl">
              THE MENU
            </h2>
          </div>

          <div className="flex w-full items-center gap-5 overflow-x-auto pb-1 md:w-auto md:flex-wrap md:gap-6 md:pb-0">
            {MENU_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`shrink-0 cursor-pointer border-b-2 pb-1.5 font-display text-xs font-bold tracking-wide transition-all duration-200 ${
                    active
                      ? "border-[#E85D2A] text-[#3B1A08]"
                      : "border-transparent text-[#6B442A]/60 hover:text-[#3B1A08]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Two-Column Editorial Menu List */}
        <div
          key={selectedCategory}
          className={`mt-5 grid flex-1 gap-x-12 gap-y-6 overflow-y-auto pr-1 ${
            showAll ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
          }`}
        >
          <div>
            <div className="animate-slide-left flex items-center gap-2 border-b-2 border-[#E85D2A] pb-2">
              <Flame className="h-4 w-4 text-[#E85D2A]" />
              <h3 className="font-condensed text-xl uppercase tracking-wider text-[#3B1A08] sm:text-2xl">
                {showAll
                  ? "SMASH BURGERS"
                  : MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
              </h3>
            </div>
            <div className="mt-2">
              {leftItems.map((item, idx) => (
                <MenuRow key={item.id} item={item} index={idx} onPreview={setPreviewItem} />
              ))}
            </div>
          </div>

          {showAll && (
            <div>
              <div className="animate-slide-right flex items-center gap-2 border-b-2 border-[#E85D2A] pb-2">
                <Utensils className="h-4 w-4 text-[#E85D2A]" />
                <h3 className="font-condensed text-xl uppercase tracking-wider text-[#3B1A08] sm:text-2xl">
                  SIDES, DRINKS &amp; PARTY BOX
                </h3>
              </div>
              <div className="mt-2">
                {rightItems.map((item, idx) => (
                  <MenuRow key={item.id} item={item} index={idx} onPreview={setPreviewItem} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Quick-Look Dish Lightbox */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.name}
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3B1A08]/45 px-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/60 bg-[#FFF9F2] p-6 text-center shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6B442A] transition-colors hover:bg-[#FDE7CE] hover:text-[#3B1A08]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-40 w-full items-center justify-center sm:h-48">
              <img
                src={previewItem.image}
                alt={previewItem.name}
                className="animate-float max-h-full w-auto object-contain drop-shadow-[0_18px_24px_rgba(59,26,8,0.24)]"
              />
            </div>

            <h3 className="mt-4 font-display text-lg font-bold text-[#3B1A08] sm:text-xl">
              {previewItem.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#6B442A] sm:text-sm">
              {previewItem.description}
            </p>
            <p className="mt-4 font-condensed text-3xl tracking-wide text-[#E85D2A]">
              {previewItem.price}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
