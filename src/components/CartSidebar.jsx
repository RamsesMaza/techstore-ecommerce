import React from "react";
import "../styles/CartSidebar.css";

export default function CartSidebar({ isOpen, onClose, cartItems = [] }) {
  return (
    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      <div className="cart-header">
        <h2>Tu carrito</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Tu carrito está vacío 😅</p>
      ) : (
        <ul className="cart-items">
          {cartItems.map((item, index) => (
            <li key={index} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-info">
                <h4>{item.title}</h4>
                <p>S/ {item.price}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-footer">
        <button className="checkout-btn">Finalizar compra</button>
      </div>
    </div>
  );
}
