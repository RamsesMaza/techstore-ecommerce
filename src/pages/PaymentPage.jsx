import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PaymentPage.css";

function PaymentPage() {
  const navigate = useNavigate();

  const handleIzipay = async () => {
    try {
      console.log("Iniciando pago con Izipay...");
      const response = await fetch("http://localhost:4000/api/createSession", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Error en la solicitud: " + response.status);

      const data = await response.json();
      alert(`Sesión Izipay creada con ID: ${data.sessionId}`);
    } catch (error) {
      console.error("Error iniciando el pago:", error);
    }
  };

  const handleCardPayment = () => {
    navigate("/pasarela-tarjeta");
  };

  return (
    <div className="payment-container">
      <h2>💳 Metodos de Pago</h2>
      <p className="payment-subtitle">Selecciona tu método de pago preferido</p>

      <div className="payment-methods">
        <div className="payment-card izipay">
          <h3>Izipay</h3>
          <p>Paga fácilmente con tu cuenta Izipay. <br /> <span>En proceso falta integrar credenciales de izipay no tengo cuenta</span> </p>
          <button className="btn-select" onClick={handleIzipay}>
            Seleccionar
          </button>
        </div>

        <div className="payment-card tarjeta">
          <h3>Tarjeta</h3>
          <p>Paga con tu tarjeta de crédito o débito. Una forma facil de poder realizar tus pagos</p>
          <button className="btn-select" onClick={handleCardPayment}>
            Seleccionar
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
