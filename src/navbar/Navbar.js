import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ user, onLogout, cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark py-3 shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/" onClick={closeMenu}>
          Mi Tienda
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className="nav-link active"
                aria-current="page"
                to="/"
                onClick={closeMenu}
              >
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products" onClick={closeMenu}>
                Productos
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contacto" onClick={closeMenu}>
                Contacto
              </Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/mis-pedidos"
                  onClick={closeMenu}
                >
                  Mis Pedidos
                </Link>
              </li>
            )}
          </ul>
          <div className="buttons">
            {user ? (
              <>
                <span className="navbar-text me-3">¡Hola, {user.email}!</span>
                <button
                  onClick={() => {
                    onLogout();
                    closeMenu();
                  }}
                  className="btn btn-outline-light ms-2"
                >
                  <i className="fa fa-sign-out-alt me-1"></i> Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-light"
                  onClick={closeMenu}
                >
                  <i className="fa fa-sign-in-alt me-1"></i> Iniciar Sesión
                </Link>
                <Link
                  to="/register"
                  className="btn btn-outline-light ms-2"
                  onClick={closeMenu}
                >
                  <i className="fa fa-user-plus me-1"></i> Registrarse
                </Link>
              </>
            )}
            <Link
              to="/carrito"
              className="btn btn-outline-light ms-2"
              onClick={closeMenu}
            >
              <i className="fa fa-shopping-cart me-1"></i> Carrito ({cartCount})
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
