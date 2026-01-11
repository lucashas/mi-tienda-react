import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css"; // Crearemos este archivo para los estilos
import CrudManager from "../login/CrudManager";
import { db } from "../firebaseConfig";
import { useProducts } from "../hooks/useProducts";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const productsCollectionRef = collection(db, "products");

function Home({ user, onLogout, addToCart }) {
  // Define aquí el correo que tendrá permisos de administrador
  const adminEmail = "stalinrobles@gmail.com"; // Reemplaza esto con tu correo real
  const navigate = useNavigate();
  const { products } = useProducts(); // Usamos el hook aquí
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedProducts, setExpandedProducts] = useState({});

  // Funciones CRUD conectadas a Firestore
  const addProduct = async (newProduct) => {
    await addDoc(productsCollectionRef, newProduct);
  };

  const updateProduct = async (updatedProduct) => {
    const productDoc = doc(db, "products", updatedProduct.id);
    await updateDoc(productDoc, updatedProduct);
  };

  const deleteProduct = async (id) => {
    const productDoc = doc(db, "products", id);
    await deleteDoc(productDoc);
  };

  // Filtrar productos: Solo mostramos los que tienen isFeatured = true y coinciden con la búsqueda
  const featuredProducts = products.filter(
    (product) =>
      product.isFeatured === true &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDescription = (id) => {
    setExpandedProducts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="home-container">
      {/* Sección Hero */}
      <header
        className="hero-section text-center text-white d-flex justify-content-center align-items-center"
        style={{
          background: "linear-gradient(to right, #6a11cb 0%, #2575fc 100%)",
          minHeight: "60vh",
        }}
      >
        <div className="container">
          <h1 className="display-3 fw-bold">Bienvenido a Mi Tienda</h1>
          <p className="lead mb-4">
            La mejor tecnología al alcance de un click. Calidad y garantía
            asegurada.
          </p>
          <button
            className="btn btn-light btn-lg fw-bold text-primary"
            onClick={() => navigate("/products")}
          >
            Ver Ofertas
          </button>
        </div>
      </header>

      {/* Sección de Beneficios */}
      <section className="container my-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 shadow-sm py-3">
              <div className="card-body">
                <i className="fas fa-shipping-fast fa-3x text-primary mb-3"></i>
                <h5 className="card-title">Envío Rápido</h5>
                <p className="card-text text-muted">
                  Envíos seguros y rápidos a todo el país.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 shadow-sm py-3">
              <div className="card-body">
                <i className="fas fa-shield-alt fa-3x text-success mb-3"></i>
                <h5 className="card-title">Garantía Segura</h5>
                <p className="card-text text-muted">
                  Todos nuestros productos cuentan con garantía de fábrica.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 shadow-sm py-3">
              <div className="card-body">
                <i className="fas fa-headset fa-3x text-info mb-3"></i>
                <h5 className="card-title">Soporte 24/7</h5>
                <p className="card-text text-muted">
                  Estamos aquí para ayudarte en cualquier momento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Testimonios */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">Lo que dicen nuestros clientes</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="mb-3 text-warning">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="card-text text-muted fst-italic">
                    "Excelente servicio y productos de alta calidad. El envío
                    fue muy rápido y todo llegó en perfectas condiciones."
                  </p>
                  <div className="d-flex align-items-center mt-3">
                    <div className="fw-bold">Juan Pérez</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="mb-3 text-warning">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star-half-alt"></i>
                  </div>
                  <p className="card-text text-muted fst-italic">
                    "Me encantó la atención al cliente. Resolvieron todas mis
                    dudas al instante. Muy recomendados."
                  </p>
                  <div className="d-flex align-items-center mt-3">
                    <div className="fw-bold">María García</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="mb-3 text-warning">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="card-text text-muted fst-italic">
                    "Los precios son inmejorables. Definitivamente volveré a
                    comprar aquí para mis próximos gadgets."
                  </p>
                  <div className="d-flex align-items-center mt-3">
                    <div className="fw-bold">Carlos Rodríguez</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Productos Destacados */}
      <section className="featured-products container">
        <h2 className="text-center mb-4">Productos Destacados</h2>

        {/* Barra de Búsqueda */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <div className="input-group shadow-sm">
              <span className="input-group-text bg-white border-end-0">
                <i className="fas fa-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="row">
          {featuredProducts.length === 0 ? (
            <div className="col-12 text-center">
              <p className="text-muted">
                {products.length === 0
                  ? "Aún no hay productos cargados en la base de datos."
                  : "No hay productos destacados para mostrar en este momento."}
              </p>
            </div>
          ) : (
            featuredProducts.map((product) => (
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
      </section>

      {/* Sección del CRUD: Solo se muestra si el email coincide con el del admin */}
      {user && user.email === adminEmail && (
        <CrudManager
          products={products}
          onAdd={addProduct}
          onUpdate={updateProduct}
          onDelete={deleteProduct}
        />
      )}
    </div>
  );
}

export default Home;
