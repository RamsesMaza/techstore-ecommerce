import { useState } from "react";
import "../styles/CategoriesBar.css";

export default function CategoriesBar({ categories = [], onSelectCategory, onSearchChange }) {
  const [selected, setSelected] = useState(categories[0]?.name || "");
  const [search, setSearch] = useState("");

  const handleSelect = (categoryName) => {
    setSelected(categoryName);
    if (onSelectCategory) onSelectCategory(categoryName);
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearch(term);
    if (onSearchChange) onSearchChange(term);
  };

  return (
    <div className="categories-bar">
      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar..."
          value={search}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      <div className="categories-list">
        {categories.map((category, index) => (
          <button
            key={category.id || index}
            className={`category-btn ${selected === category.name ? "active" : ""}`}
            onClick={() => handleSelect(category.name)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
