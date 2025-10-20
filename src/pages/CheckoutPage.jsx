import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import { useNavigate } from "react-router-dom";
import "../styles/CheckoutPage.css";

export default function CheckoutPage() {
  const { carrito } = useContext(CarritoContext);
  const navigate = useNavigate();

  if (!carrito) return <p>No se encontró información del carrito.</p>;

  const total = carrito.reduce(
    (acc, item) => acc + (item.precio || item.price || 0) * item.cantidad,
    0
  );

  const irAPago = () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }
    navigate("/pago");
  };

  return (
    <div className="checkout-container">
      <h2>Resumen de tu compra</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <>
          <div className="checkout-lista">
            {carrito.map((item) => {
              const nombre = item.nombre || item.title || "Producto sin nombre";
              const precio = item.precio || item.price || 0;
              const imagen = item.imagen || item.image || "";
              const subtotal = precio * item.cantidad;

              return (
                <div key={item.id} className="checkout-item">
                  <img src={imagen} alt={nombre} />
                  <div className="checkout-info">
                    <h3>{nombre}</h3>
                    <p>Precio: S/ {precio.toFixed(2)}</p>
                    <p>Cantidad: {item.cantidad}</p>
                    <p>Subtotal: S/ {subtotal.toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="checkout-total">
            <h3>Total: S/ {total.toFixed(2)}</h3>
            <button onClick={irAPago}>Realizar pago</button>
          </div>
        </>
      )}
    </div>
  );
}
