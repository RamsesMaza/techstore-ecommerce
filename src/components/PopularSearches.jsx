import { useNavigate } from "react-router-dom";
import popularSearches from "../data/popularSearches";
import "../styles/PopularSearches.css";

export default function PopularSearches() {
  const navigate = useNavigate();

  const handleSearchClick = (term) => {
    navigate("/catalogo", { state: { searchTerm: term } });
  };

  return (
    <div className="popular-searches">
      <h2>Búsquedas populares</h2>
      <div className="search-list">
        {popularSearches.map((item) => (
          <button
            key={item.id}
            className="search-item"
            onClick={() => handleSearchClick(item.term)}
          >
            {item.term}
          </button>
        ))}
      </div>
    </div>
  );
}
