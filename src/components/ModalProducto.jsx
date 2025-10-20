import React from "react";
import "../styles/ModalProducto.css";

export default function ModalProducto({ producto, onClose, onAddToCart }) {
  if (!producto) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-producto" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="modal-content">
          <div className="modal-left">
            <img
              src={producto.image}
              alt={producto.title}
              className="modal-image"
            />
          </div>

          <div className="modal-right">
            <h2 className="modal-title">{producto.title}</h2>

            <p className="modal-description">
              {producto.longDescription || "Sin descripción detallada."}
            </p>

            <div className="modal-price">
              <span className="price">S/ {producto.price.toFixed(2)}</span>
            </div>

            <button
              className="add-cart-btn"
              onClick={() => onAddToCart(producto)}
            >
              🛒 Añadir al carrito
            </button>

            {producto.specs && (
              <div className="modal-specs">
                <h3>Especificaciones</h3>
                <ul>
                  {Object.entries(producto.specs).map(([key, value]) => (
                    <li key={key}>
                      <strong>{key}:</strong> {value}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
