import React from "react";
import "../styles/Nosotros.css";

export default function Nosotros() {
  return (
    <div className="nosotros-page">
      <section className="nosotros-hero">
        <div className="nosotros-overlay">
          <h1>Sobre <span>TechStore</span></h1>
          <p>
            Innovación, pasión y tecnología. Llevamos los mejores gadgets hasta tus manos.
          </p>
        </div>
      </section>

      <section className="nosotros-historia">
        <div className="historia-texto">
          <h2>Nuestra Historia</h2>
          <p>
            Fundada en 2015, <strong>TechStore</strong> nació con el propósito de acercar la tecnología de vanguardia a todos los hogares del Perú.  
            Empezamos como una pequeña tienda en línea apasionada por los gadgets, y hoy somos una empresa líder en productos electrónicos y accesorios innovadores.
          </p>
          <p>
            Nuestro compromiso siempre ha sido ofrecer productos de alta calidad, precios competitivos y una experiencia de compra rápida y confiable.
          </p>
        </div>
        <div className="historia-imagen">
          <img src="https://cdn.pixabay.com/photo/2017/01/06/19/15/startup-1957470_1280.jpg" alt="Nuestra historia" />
        </div>
      </section>

      <section className="nosotros-mv">
        <div className="mv-card">
          <img src="https://cdn.pixabay.com/photo/2016/11/29/03/53/technology-1869306_1280.jpg" alt="Misión TechStore" />
          <div>
            <h3>🎯 Nuestra Misión</h3>
            <p>
              Acercar la tecnología más avanzada a cada persona, mejorando su estilo de vida mediante soluciones inteligentes, sostenibles y accesibles.
            </p>
          </div>
        </div>
        <div className="mv-card">
          <img src="https://cdn.pixabay.com/photo/2017/06/29/05/00/vision-2450626_1280.jpg" alt="Visión TechStore" />
          <div>
            <h3>🚀 Nuestra Visión</h3>
            <p>
              Ser la tienda tecnológica más confiable e innovadora del Perú y Latinoamérica, liderando la revolución digital en cada hogar y oficina.
            </p>
          </div>
        </div>
      </section>

      <section className="nosotros-equipo">
        <h2>Nuestro Equipo</h2>
        <p>
          Un grupo de apasionados por la tecnología, la innovación y el servicio al cliente.
        </p>
        <div className="equipo-grid">
          <div className="equipo-card">
            <img src="https://cdn.pixabay.com/photo/2016/11/29/12/54/entrepreneur-1868817_1280.jpg" alt="CEO" />
            <h4>Mariana López</h4>
            <p>CEO & Fundadora</p>
          </div>
          <div className="equipo-card">
            <img src="https://cdn.pixabay.com/photo/2019/01/17/13/25/man-3930424_1280.jpg" alt="CTO" />
            <h4>Andrés Torres</h4>
            <p>CTO - Director de Tecnología</p>
          </div>
          <div className="equipo-card">
            <img src="https://cdn.pixabay.com/photo/2016/11/29/09/17/people-1867009_1280.jpg" alt="Soporte" />
            <h4>Lucía Ramos</h4>
            <p>Soporte Técnico & Atención al Cliente</p>
          </div>
        </div>
      </section>

      <section className="nosotros-valores">
        <h2>Nuestros Valores</h2>
        <div className="valores-grid">
          <div className="valor-card">
            <h3>💡 Innovación</h3>
            <p>Buscamos constantemente nuevas formas de mejorar y ofrecer soluciones tecnológicas modernas.</p>
          </div>
          <div className="valor-card">
            <h3>🤝 Confianza</h3>
            <p>La transparencia y la calidad son pilares fundamentales en nuestra relación con los clientes.</p>
          </div>
          <div className="valor-card">
            <h3>⚡ Eficiencia</h3>
            <p>Garantizamos una experiencia de compra ágil, segura y sin complicaciones.</p>
          </div>
          <div className="valor-card">
            <h3>🌍 Responsabilidad</h3>
            <p>Nos comprometemos con el medio ambiente y fomentamos un consumo tecnológico responsable.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
