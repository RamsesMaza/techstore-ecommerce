import { useState } from "react";
import Carousel from "../components/Hero";
import CategoriesBar from "../components/CategoriesBar";
import Card from "../components/Card";
import PopularSearches from "../components/PopularSearches";
import InfoCards from "../components/InfoCards";
import "../styles/Inicio.css";
import "../styles/global.css";

import productos from "../data/productos";
import categories from "../data/categories";
import popularSearches from "../data/popularSearches";
import infoCards from "../data/infoCards";

export default function Inicio() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    setVisibleCount(8);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setVisibleCount(8);
  };

  const filteredProducts = productos.filter((p) => {
    const matchesCategory =
      selectedCategory === "Todos" || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="inicio-page">
      <Carousel items={productos.slice(0, 3)} />

      <CategoriesBar
        categories={[{ name: "Todos" }, ...categories]}
        onSelectCategory={handleCategorySelect}
        onSearchChange={handleSearchChange}
      />

      <div className="cards-container">
        <Card productos={visibleProducts} />
      </div>

      {filteredProducts.length > visibleCount && (
        <div className="show-more-container">
          <button
            className="show-more-btn"
            onClick={() => setVisibleCount((prev) => prev + 8)}
          >
            Mostrar más
          </button>
        </div>
      )}

      <PopularSearches popularSearches={popularSearches} />
      <InfoCards infoCards={infoCards} />
    </div>
  );
}
