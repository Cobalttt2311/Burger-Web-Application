import { Check, ChevronDown, Clock, Copy, MapPin } from "lucide-react";
import { useState } from "react";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { FAQ_ITEMS } from "../data/smashbunData";

const STORE_ADDRESS = "Jl. Raya Jatinangor No. 21 (Near Unpad), Sumedang, West Java";

const DELIVERY_APPS = [
  { name: "GoFood", logo: "/images/gofood.webp", heightClass: "h-5" },
  { name: "GrabFood", logo: "/images/grab-logo.png", heightClass: "h-4" },
  { name: "ShopeeFood", logo: "/images/shopee-food.png", heightClass: "h-6" },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
    </svg>
  );
}

export function LocationPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(STORE_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="flex h-full w-full flex-col justify-start overflow-y-auto px-4 pb-24 pt-20 sm:px-6 md:pb-8 md:pt-24 lg:justify-center lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Minimalist Store Address, Hours, Map, Delivery Logos & Social Icons */}
          <div className="animate-slide-left lg:col-span-6">
            <h2 className="menu-title-shadow font-condensed text-4xl uppercase tracking-wide text-[#3B1A08] sm:text-5xl lg:text-6xl">
              FIND OUR STORE
            </h2>

            <div className="mt-4 space-y-2.5 text-xs text-[#6B442A] sm:mt-5 sm:text-sm">
              <div className="flex items-start justify-between gap-3">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D2A]" />
                  <span>{STORE_ADDRESS}</span>
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy store address"
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 font-display text-xs font-bold transition-all active:scale-95 ${
                    copied
                      ? "bg-[#1DB954]/15 text-[#14833B]"
                      : "text-[#E85D2A] hover:bg-[#FDE7CE]"
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#E85D2A]" />
                <span>Open Daily, 11:00 – 22:00 WIB</span>
              </p>
            </div>

            {/* Clean Embedded Google Map */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#3B1A08]/10 transition-shadow duration-300 hover:shadow-lg sm:mt-5">
              <iframe
                title="Atelier Bun Store Map"
                src="https://www.google.com/maps?q=Universitas+Padjadjaran+Jatinangor,West+Java&output=embed"
                loading="lazy"
                className="h-44 w-full border-0 sm:h-52"
              />
            </div>

            {/* Delivery Platform Logos + IG & TikTok Icons */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#3B1A08]/10 pt-5">
              <div className="flex items-center gap-5">
                {DELIVERY_APPS.map((app) => (
                  <button
                    key={app.name}
                    type="button"
                    title={app.name}
                    className="cursor-pointer opacity-80 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:opacity-100 active:scale-95"
                  >
                    <img
                      src={app.logo}
                      alt={app.name}
                      className={`${app.heightClass} w-auto object-contain`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Atelier Bun Instagram @atelierbun"
                  title="Instagram @atelierbun"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#3B1A08] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE7CE] hover:text-[#E85D2A] active:scale-95"
                >
                  <InstagramIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Atelier Bun TikTok @atelierbun"
                  title="TikTok @atelierbun"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#3B1A08] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE7CE] hover:text-[#E85D2A] active:scale-95"
                >
                  <TikTokIcon className="h-4 w-4" />
                </button>
                <span className="font-display text-xs font-semibold text-[#6B442A]">
                  @atelierbun
                </span>
              </div>
            </div>
          </div>

          {/* Right: Staggered Smooth Animated FAQ Accordion */}
          <div className="flex flex-col justify-between border-t border-[#3B1A08]/10 pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div className="animate-slide-right">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D2A]">
                FAQ
              </p>
              <h3 className="mt-1 font-condensed text-3xl uppercase tracking-wide text-[#3B1A08] sm:text-4xl">
                COMMON QUESTIONS
              </h3>

              <div className="mt-4 divide-y divide-[#3B1A08]/10">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      style={{ animationDelay: `${(idx + 1) * 85}ms` }}
                      className="animate-fade-up py-3.5 first:pt-1 sm:py-4"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-display text-sm font-bold text-[#3B1A08] transition-colors hover:text-[#E85D2A] sm:text-base"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#E85D2A]" : "text-[#6B442A]/60"
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-xs leading-relaxed text-[#6B442A] sm:text-sm">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="animate-fade-up mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#3B1A08]/10 pt-5 sm:flex-row sm:items-center"
              style={{ animationDelay: "280ms" }}
            >
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#3B1A08]">
                  Party Box &amp; Bulk Orders
                </p>
                <p className="mt-0.5 text-xs text-[#6B442A]">
                  Message us on WhatsApp at least 1 day ahead.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#3B1A08] px-5 py-2.5 font-display text-xs font-bold text-[#FFF9F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#240F04] active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>Chat Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
