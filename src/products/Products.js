import React, { useState, useEffect } from "react";
import { useProducts } from "../hooks/useProducts";

const Products = ({ addToCart }) => {
  const { products, loading } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // 'asc' (ascendente) o 'desc' (descendente)
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8); // Cantidad de productos por página
  const [expandedProducts, setExpandedProducts] = useState({}); // Estado para manejar la expansión

  // Reiniciar a la página 1 cuando cambia el término de búsqueda
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Lógica de Filtrado y Ordenamiento
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      // Limpiamos el precio de símbolos como '$' para poder ordenar numéricamente
      const priceA = parseFloat(String(a.price).replace(/[^0-9.-]+/g, ""));
      const priceB = parseFloat(String(b.price).replace(/[^0-9.-]+/g, ""));

      if (isNaN(priceA) || isNaN(priceB)) return 0; // Manejo de seguridad

      if (sortOrder === "asc") return priceA - priceB;
      return priceB - priceA;
    });

  // Lógica de Paginación: Obtener productos actuales
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Función para alternar "Ver más" / "Ver menos"
  const toggleDescription = (id) => {
    setExpandedProducts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Catálogo Completo</h2>

      {/* Controles: Buscador y Ordenamiento */}
      <div className="row mb-4 justify-content-center">
        <div className="col-md-5 mb-2">
          <div className="input-group shadow-sm">
            <span className="input-group-text bg-white border-end-0">
              <i className="fas fa-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="Buscar producto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3 mb-2">
          <select
            className="form-select shadow-sm"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Precio: Menor a Mayor</option>
            <option value="desc">Precio: Mayor a Menor</option>
          </select>
        </div>
      </div>

      {/* Información de Paginación */}
      {filteredProducts.length > 0 && (
        <div className="text-center mb-3">
          <span className="text-muted">
            Mostrando {indexOfFirstItem + 1} -{" "}
            {Math.min(indexOfLastItem, filteredProducts.length)} de{" "}
            {filteredProducts.length} productos
          </span>
        </div>
      )}

      {/* Grid de Productos */}
      <div className="row">
        {filteredProducts.length === 0 ? (
          <div className="col-12 text-center py-5">
            <i className="fas fa-box-open fa-3x text-muted mb-3"></i>
            <p className="text-muted">
              {products.length === 0
                ? "No hay productos disponibles en este momento."
                : "No encontramos productos con ese nombre."}
            </p>
          </div>
        ) : (
          currentProducts.map((product) => (
            // Aquí aplicamos las clases para tarjetas más compactas y responsivas
            <div key={product.id} className="col-6 col-md-4 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div
                  style={{
                    height: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px",
                  }}
                >
                  <img
                    src={product.imageUrl}
                    className="card-img-top"
                    alt={product.name}
                    style={{ maxHeight: "100%", objectFit: "contain" }}
                  />
                </div>
                <div className="card-body d-flex flex-column text-center">
                  <h6 className="card-title fw-bold text-truncate">
                    {product.name}
                  </h6>
                  <p
                    className="card-text small text-muted"
                    title={product.description}
                    style={
                      expandedProducts[product.id]
                        ? { fontSize: "0.8rem" }
                        : {
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            fontSize: "0.8rem",
                          }
                    }
                  >
                    {product.description}
                  </p>
                  {product.description && product.description.length > 60 && (
                    <button
                      className="btn btn-link btn-sm p-0 mb-2 text-decoration-none"
                      onClick={() => toggleDescription(product.id)}
                    >
                      {expandedProducts[product.id] ? "Ver menos" : "Ver más"}
                    </button>
                  )}
                  <p className="card-text text-primary fw-bold">
                    {product.price}
                  </p>
                  <button
                    className="btn btn-outline-primary btn-sm mt-auto rounded-pill"
                    onClick={() => addToCart(product)}
                  >
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Controles de Paginación */}
      {filteredProducts.length > itemsPerPage && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              >
                Anterior
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => (
              <li
                key={i + 1}
                className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
              >
                <button
                  onClick={() => setCurrentPage(i + 1)}
                  className="page-link"
                >
                  {i + 1}
                </button>
              </li>
            ))}
            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
              >
                Siguiente
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default Products;
