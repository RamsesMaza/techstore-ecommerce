import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { CarritoContext } from "../context/CarritoContext";
import "../styles/Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const {
    carrito,
    eliminarDelCarrito,
    incrementarCantidad,
    disminuirCantidad,
  } = useContext(CarritoContext);
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleCart = () => setCartOpen(!cartOpen);

  const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
  const totalPrice = carrito.reduce(
    (total, item) => total + item.price * item.cantidad,
    0
  );

  return (
    <>
      <header className="header">
        <div className="logo">
          <div className="logo-icon">⚡</div>
          <div className="logo-text">TechStore</div>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/contacto">Contáctanos</Link></li>
          </ul>
        </nav>

        <div className="header-actions">
          <FaUser className="user-icon" />
          <div className="cart-container" onClick={toggleCart}>
            <FaShoppingCart className="cart-icon" />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </div>
        </div>
      </header>

      <div className={`cart-sidebar ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>🛒 Tu carrito</h2>
          <FaTimes className="close-cart" onClick={toggleCart} />
        </div>

        <div className="cart-content">
          {carrito.length === 0 ? (
            <p>Tu carrito está vacío.</p>
          ) : (
            <ul className="cart-list">
              {carrito.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} />
                  <div className="cart-info">
                    <h4>{item.title}</h4>
                    <p>Precio unitario: S/ {item.price.toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button onClick={() => disminuirCantidad(item.id)}>-</button>
                      <span>{item.cantidad}</span>
                      <button onClick={() => incrementarCantidad(item.id)}>+</button>
                    </div>
                    <p>Total: S/ {(item.price * item.cantidad).toFixed(2)}</p>
                    <button
                      className="remove-btn"
                      onClick={() => eliminarDelCarrito(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {carrito.length > 0 && (
          <div className="cart-footer">
            <p>Total: <strong>S/ {totalPrice.toFixed(2)}</strong></p>
            <button 
              className="checkout-btn" 
              onClick={() => {
                setCartOpen(false);
                navigate("/checkout");
              }}
            >
              Finalizar compra
            </button>
          </div>
        )}
      </div>

      {cartOpen && <div className="overlay" onClick={toggleCart} />}
    </>
  );
}
