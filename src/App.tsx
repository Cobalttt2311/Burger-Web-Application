import { useState } from "react";
import { Navbar, type ActiveTab } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { MenuPage } from "./pages/MenuPage";
import { AboutPage } from "./pages/AboutPage";
import { LocationPage } from "./pages/LocationPage";
import type { CategoryId } from "./data/smashbunData";

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("beranda");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");

  const isHero = activeTab === "beranda";

  return (
    <div
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-300 ${
        isHero ? "bg-cover bg-center text-white" : "bg-[#FFF9F2] text-[#3B1A08]"
      }`}
      style={isHero ? { backgroundImage: "url('/images/banner_color.webp')" } : undefined}
    >
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="h-full w-full">
        {activeTab === "beranda" && (
          <HomePage onGoToMenu={() => setActiveTab("menu")} />
        )}
        {activeTab === "kategori" && <CategoriesPage />}
        {activeTab === "menu" && (
          <MenuPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
        {activeTab === "tentang" && <AboutPage />}
        {activeTab === "lokasi" && <LocationPage />}
      </main>

      <footer className="pointer-events-none fixed bottom-1.5 left-0 right-0 z-30 flex justify-center px-4">
        <p
          className={`pointer-events-auto font-display text-[10px] tracking-wide sm:text-[11px] ${
            isHero ? "text-white/75" : "text-[#6B442A]/70"
          }`}
        >
          &copy; {new Date().getFullYear()} Atelier Bun &bull; Made by{" "}
          <a
            href="https://cobalttt2311.github.io/portofolio/"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-bold underline-offset-2 transition-colors hover:underline ${
              isHero ? "text-white" : "text-[#E85D2A] hover:text-[#3B1A08]"
            }`}
          >
            Cobalt
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
