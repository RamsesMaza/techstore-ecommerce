import React, { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import productos from "../data/productos";
import "../styles/Catalogo.css";
import ModalProducto from "../components/ModalProducto";
import { CarritoContext } from "../context/CarritoContext";

export default function Catalogo() {
  const location = useLocation();
  const searchTermFromState = location.state?.searchTerm || "";
  const [paginaActual, setPaginaActual] = useState(1);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [searchTerm, setSearchTerm] = useState(searchTermFromState);
  const { agregarAlCarrito } = useContext(CarritoContext);

  const productosPorPagina = 8;
  const indiceInicial = (paginaActual - 1) * productosPorPagina;
  const indiceFinal = indiceInicial + productosPorPagina;

  const productosFiltrados = productos.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const productosVisibles = productosFiltrados.slice(indiceInicial, indiceFinal);
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

  const cambiarPagina = (pagina) => {
    if (pagina > 0 && pagina <= totalPaginas) setPaginaActual(pagina);
  };

  const abrirModal = (producto) => setProductoSeleccionado(producto);
  const cerrarModal = () => setProductoSeleccionado(null);

  useEffect(() => {
    if (searchTermFromState) {
      setSearchTerm(searchTermFromState);
      setPaginaActual(1);
    }
  }, [searchTermFromState]);

  return (
    <div className="catalogo-page">
      <div className="filters">
        <h2>Filtros</h2>
        <label>Categoría:</label>
        <select>
          <option>Todos</option>
          <option>Electrónica</option>
          <option>Hogar</option>
          <option>Computadoras</option>
        </select>

        <label>Precio:</label>
        <div className="price-inputs">
          <input type="number" placeholder="Mínimo" />
          <span>-</span>
          <input type="number" placeholder="Máximo" />
        </div>

        <button className="apply-btn">Aplicar Filtros</button>
      </div>

      <div className="catalogo-content">
        <h1>Catálogo de Productos</h1>

        <input
          type="text"
          placeholder="Buscar producto..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="cards-container">
          {productosVisibles.length > 0 ? (
            productosVisibles.map((producto, index) => (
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
            ))
          ) : (
            <p>No se encontraron productos para “{searchTerm}”.</p>
          )}
        </div>

        <div className="pagination">
          <button onClick={() => cambiarPagina(paginaActual - 1)}>‹</button>
          {Array.from({ length: totalPaginas }, (_, i) => (
            <button
              key={i}
              className={paginaActual === i + 1 ? "active" : ""}
              onClick={() => cambiarPagina(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => cambiarPagina(paginaActual + 1)}>›</button>
        </div>
      </div>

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
