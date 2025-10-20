import React, { useState, useContext } from "react";
import "../styles/Card.css";
import ModalProducto from "./ModalProducto";
import { CarritoContext } from "../context/CarritoContext";

export default function Card({ productos = [] }) {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const { agregarAlCarrito } = useContext(CarritoContext);

  const productosVisibles = productos.slice(0, 8);

  const abrirModal = (producto) => setProductoSeleccionado(producto);
  const cerrarModal = () => setProductoSeleccionado(null);

  return (
    <div className="cards-container">
      {productosVisibles.map((producto, index) => (
        <div className="card" key={index}>
          <img
            src={producto.image}
            alt={producto.title}
            className="card-image"
          />
          <div className="card-body">
            <h3 className="card-title">{producto.title}</h3>
            <p className="card-description">{producto.shortDescription}</p>
            <p className="card-price">S/ {producto.price.toFixed(2)}</p>
            <button
              className="card-btn"
              onClick={() => abrirModal(producto)}
            >
              Comprar
            </button>
          </div>
        </div>
      ))}

      {productoSeleccionado && (
        <ModalProducto
          producto={productoSeleccionado}
          onClose={cerrarModal}
          onAddToCart={agregarAlCarrito}
        />
      )}
    </div>
  );
}
