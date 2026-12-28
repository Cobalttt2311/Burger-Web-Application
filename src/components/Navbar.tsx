import { Home, Info, LayoutGrid, MapPin, UtensilsCrossed } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

export type ActiveTab = "beranda" | "kategori" | "menu" | "tentang" | "lokasi";

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof Home }[] = [
  { id: "beranda", label: "Home", icon: Home },
  { id: "kategori", label: "Categories", icon: LayoutGrid },
  { id: "menu", label: "Menu", icon: UtensilsCrossed },
  { id: "tentang", label: "About", icon: Info },
  { id: "lokasi", label: "Location", icon: MapPin },
];

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  const isHero = activeTab === "beranda";

  return (
    <>
      {/* Top Bar: Logo + Desktop Centered Nav Pill + Order Button */}
      <header className="fixed left-0 right-0 top-0 z-50 pt-3 sm:pt-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3 lg:px-8">
          {/* Left: Official Atelier Bun Logo */}
          <button
            type="button"
            onClick={() => onSelectTab("beranda")}
            aria-label="Back to Atelier Bun Home"
            className="flex shrink-0 cursor-pointer items-center justify-self-start transition-transform hover:scale-105"
          >
            <img
              src="/images/logo-atelier.png"
              alt="Atelier Bun Logo"
              className="h-10 w-auto object-contain sm:h-12 md:h-14"
            />
          </button>

          {/* Desktop Centered Nav Pill */}
          <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-1 justify-self-center rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-300 md:flex ${
              isHero
                ? "border-white/40 bg-[#3B1A08]/20 shadow-[0_8px_28px_rgba(92,35,5,0.22)]"
                : "border-[#3B1A08]/10 bg-[#FDE7CE]/75 shadow-[0_6px_24px_rgba(59,26,8,0.08)]"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-xs font-bold tracking-wide transition-all duration-300 ${
                    isActive
                      ? isHero
                        ? "bg-[#FFF9F2] text-[#3B1A08] shadow-sm"
                        : "bg-[#E85D2A] text-white shadow-sm"
                      : isHero
                        ? "text-white/90 hover:bg-white/20 hover:text-white"
                        : "text-[#6B442A] hover:bg-white/70 hover:text-[#3B1A08]"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isActive ? (isHero ? "text-[#E85D2A]" : "text-white") : ""
                    }`}
                  />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Order Button with WhatsApp Icon */}
          <button
            type="button"
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 justify-self-end rounded-full bg-[#3B1A08] px-4 py-2 font-display text-xs font-bold text-[#FFF9F2] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#2A1104] active:scale-95 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Order</span>
          </button>
        </div>
      </header>

      {/* Mobile Floating Bottom Navigation Dock (< 768px) */}
      <nav
        aria-label="Mobile navigation"
        className={`fixed bottom-7 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-300 md:hidden ${
          isHero
            ? "border-white/40 bg-[#3B1A08]/35 shadow-[0_10px_30px_rgba(59,26,8,0.35)]"
            : "border-[#3B1A08]/15 bg-[#FFF9F2]/92 shadow-[0_10px_30px_rgba(59,26,8,0.16)]"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelectTab(item.id)}
              className={`inline-flex cursor-pointer items-center justify-center rounded-full font-display text-[11px] font-bold transition-all duration-300 active:scale-95 ${
                isActive
                  ? isHero
                    ? "gap-1.5 bg-[#FFF9F2] px-3.5 py-2 text-[#3B1A08] shadow-sm"
                    : "gap-1.5 bg-[#E85D2A] px-3.5 py-2 text-white shadow-sm"
                  : isHero
                    ? "h-10 w-10 text-white/90 hover:bg-white/15"
                    : "h-10 w-10 text-[#6B442A] hover:bg-[#FDE7CE]/70"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? (isHero ? "text-[#E85D2A]" : "text-white") : ""
                }`}
              />
              {isActive && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </>
  );
}
