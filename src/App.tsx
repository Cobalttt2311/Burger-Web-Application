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
    </div>
  );
}

export default App;
