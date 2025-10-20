import React, { useState } from "react";
import "../styles/Contacto.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    asunto: "",
    mensaje: "",
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.correo || !formData.mensaje) {
      alert("⚠️ Por favor completa todos los campos obligatorios.");
      return;
    }
    setEnviado(true);
    setFormData({ nombre: "", correo: "", asunto: "", mensaje: "" });
  };

  return (
    <div className="contacto-page">
      <section className="contacto-hero">
        <h1>Contáctanos</h1>
        <p>
          ¿Tienes dudas, comentarios o necesitas una cotización?  
          Nuestro equipo de expertos en tecnología está listo para ayudarte.
        </p>
      </section>

      <section className="contacto-container">
        <div className="contacto-info">
          <h2>📞 Información de contacto</h2>
          <p>
            En <strong>TechStore</strong> creemos que la comunicación es clave.  
            Puedes escribirnos o visitarnos en nuestra oficina.
          </p>
          <ul>
            <li>
              <FaPhoneAlt /> +51 999 123 456
            </li>
            <li>
              <FaEnvelope /> soporte@techstore.pe
            </li>
            <li>
              <FaMapMarkerAlt /> Av. Tecnología 123, Miraflores, Lima, Perú
            </li>
          </ul>

          <div className="contacto-horario">
            <h3>🕒 Horario de atención</h3>
            <p>Lunes a Viernes: 9:00 a.m. - 7:00 p.m.</p>
            <p>Sábados: 10:00 a.m. - 4:00 p.m.</p>
          </div>
        </div>

        <div className="contacto-form">
          {!enviado ? (
            <form onSubmit={handleSubmit}>
              <h2>Envíanos un mensaje</h2>

              <label>Nombre completo *</label>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={handleChange}
              />

              <label>Correo electrónico *</label>
              <input
                type="email"
                name="correo"
                placeholder="tuemail@ejemplo.com"
                value={formData.correo}
                onChange={handleChange}
              />

              <label>Asunto</label>
              <input
                type="text"
                name="asunto"
                placeholder="Ej: Consulta sobre laptop gaming"
                value={formData.asunto}
                onChange={handleChange}
              />

              <label>Mensaje *</label>
              <textarea
                name="mensaje"
                placeholder="Escribe tu mensaje aquí..."
                value={formData.mensaje}
                onChange={handleChange}
              ></textarea>

              <button type="submit">Enviar mensaje</button>
            </form>
          ) : (
            <div className="mensaje-enviado">
              <h2>✅ ¡Mensaje enviado con éxito!</h2>
              <p>Gracias por contactarnos. Nuestro equipo responderá pronto.</p>
              <button onClick={() => setEnviado(false)}>Enviar otro mensaje</button>
            </div>
          )}
        </div>
      </section>

      <section className="contacto-mapa">
        <h2>Encuéntranos aquí</h2>
        <iframe
          title="Ubicación TechStore"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.8996721903075!2d-77.03331268561962!3d-12.122548646309263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c819b2dce9cb%3A0x52e11dd6c48d6a5e!2sMiraflores%2C%20Lima!5e0!3m2!1ses!2spe!4v1684567890123!5m2!1ses!2spe"
          width="60%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}
