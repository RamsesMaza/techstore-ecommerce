import React from "react";
import { useCarrito } from "../context/CarritoContext";
import { useNavigate } from "react-router-dom";
import "../styles/PasarelaTarjeta.css";

const PasarelaTarjeta = () => {
  const { carrito, vaciarCarrito } = useCarrito();
  const navigate = useNavigate();

  const subtotal = carrito.reduce(
    (acc, item) => acc + (item.precio || item.price || 0) * item.cantidad,
    0
  );
  const envio = 0;
  const total = subtotal + envio;

  const handlePago = (e) => {
    e.preventDefault();

    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    alert("✅ Compra exitosa. ¡Gracias por tu compra!");

    vaciarCarrito();
    navigate("/");
  };

  return (
    <div className="checkout-container">
      <div className="checkout-items">
        <h3>
          Items ({carrito.length} producto{carrito.length !== 1 && "s"})
        </h3>
        <button className="vaciar-btn" onClick={vaciarCarrito}>
          Vaciar carrito
        </button>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío</p>
        ) : (
          carrito.map((item) => {
            const nombre = item.nombre || item.title || "Producto sin nombre";
            const precio = item.precio || item.price || 0;
            const descripcion =
              item.descripcion || item.description || "Sin descripción";
            const imagen = item.imagen || item.image || "";

            return (
              <div key={item.id} className="checkout-item">
                <img src={imagen} alt={nombre} />
                <div className="checkout-info">
                  <h4>{nombre}</h4>
                  <p className="descripcion">{descripcion}</p>
                  <p>
                    Cantidad: {item.cantidad} <br />
                    <span className="precio">S/ {precio.toFixed(2)}</span>
                  </p>
                </div>
              </div>
            );
          })
        )}

        <div className="resumen">
          <h4>Resumen del pedido</h4>
          <p>
            Subtotal: <span>S/ {subtotal.toFixed(2)}</span>
          </p>
          <p>
            Descuento: <span>- S/ 0.00</span>
          </p>
          <p>
            Envío: <span>GRATIS</span>
          </p>
          <h3>
            Total: <span>S/ {total.toFixed(2)}</span>
          </h3>
        </div>
      </div>

      {/* Columna Derecha: Formulario de pago */}
      <div className="checkout-pago">
        <h3>Pasarela de Pago</h3>
        <div className="logos">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
            alt="Mastercard"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
            alt="Visa"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
            alt="PayPal"
          />
        </div>

        <form onSubmit={handlePago}>
          <label>Nombre del titular</label>
          <input type="text" placeholder="Nombre en la tarjeta" required />

          <label>Número de tarjeta</label>
          <input type="text" placeholder="XXXX XXXX XXXX XXXX" required />

          <div className="card-details">
            <div>
              <label>Fecha de vencimiento</label>
              <input type="text" placeholder="MM/AA" required />
            </div>
            <div>
              <label>CVC</label>
              <input type="text" placeholder="123" required />
            </div>
          </div>

          <button type="submit" className="pagar-btn">
            Pagar ahora
          </button>
        </form>
      </div>
    </div>
  );
};

export default PasarelaTarjeta;
