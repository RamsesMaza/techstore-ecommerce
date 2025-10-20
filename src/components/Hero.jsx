import "../styles/Hero.css";
import productos from "../data/productos";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  const producto = productos.find((p) =>
    p.title.toLowerCase().includes("samsung galaxy s24")
  );

  if (!producto) return null;

  const irACatalogo = () => {
    navigate("/catalogo");
  };

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${producto.image})` }}
    >
      <div className="hero-overlay">
        <div className="hero-text">
          <h1 className="hero-title">{producto.title}</h1>
          <p className="hero-description">{producto.description}</p>
          <p className="hero-price">S/ {producto.price.toFixed(2)}</p>
          <button className="hero-button" onClick={irACatalogo}>
            Comprar ahora
          </button>
        </div>
      </div>
    </section>
  );
}
