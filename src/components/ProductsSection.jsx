import { useState, useMemo } from "react";
import CategoriesBar from "./CategoriesBar";
import "../styles/ProductsSection.css";

export default function ProductsSection({ products = [], categories = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    setVisibleCount(8);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value || "");
    setVisibleCount(8);
  };

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory = !selectedCategory || p.category === selectedCategory;
      const matchSearch =
        !term ||
        p.title.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term));
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="products-section">
      <CategoriesBar
        categories={categories}
        onSelectCategory={handleSelectCategory}
        onSearch={handleSearch}
      />

      <div className="cards-container">
        {visibleProducts.length > 0 ? (
          visibleProducts.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.title} className="card-img" />
              <div className="card-body">
                <h3 className="card-title">{product.title}</h3>
                <p className="card-description">{product.description}</p>
                <div className="card-price">S/ {product.price.toFixed(2)}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">No se encontraron productos.</div>
        )}
      </div>

      {filteredProducts.length > visibleCount && (
        <div className="show-more-wrap">
          <button className="show-more" onClick={() => setVisibleCount((v) => v + 8)}>
            Mostrar más
          </button>
        </div>
      )}
    </div>
  );
}
