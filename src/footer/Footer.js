import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">
          {/* Columna 1: Logo y descripción */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">
              Mi Tienda
            </h5>
            <p>
              Tu destino número uno para tecnología. Ofrecemos los mejores
              productos con garantía y soporte garantizado.
            </p>
          </div>

          {/* Columna 2: Enlaces útiles */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">
              Enlaces
            </h5>
            <p>
              <Link
                to="/"
                className="text-white"
                style={{ textDecoration: "none" }}
              >
                Inicio
              </Link>
            </p>
            <p>
              <Link
                to="/products"
                className="text-white"
                style={{ textDecoration: "none" }}
              >
                Productos
              </Link>
            </p>
            <p>
              <Link
                to="/contacto"
                className="text-white"
                style={{ textDecoration: "none" }}
              >
                Contacto
              </Link>
            </p>
          </div>

          {/* Columna 3: Contacto */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">
              Contacto
            </h5>
            <p>
              <i className="fas fa-home mr-3"></i> Quito, Ecuador
            </p>
            <p>
              <i className="fas fa-envelope mr-3"></i> info@mitienda.com
            </p>
            <p>
              <i className="fas fa-phone mr-3"></i> +593 99 999 9999
            </p>
          </div>
        </div>

        <hr className="mb-4" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p>
              © {new Date().getFullYear()} Todos los derechos reservados por:
              <a href="/" style={{ textDecoration: "none" }}>
                <strong className="text-warning"> Mi Tienda</strong>
              </a>
            </p>
          </div>
          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-right">
              <ul className="list-unstyled list-inline">
                <li className="list-inline-item">
                  <a
                    href="https://www.facebook.com"
                    className="btn-floating btn-sm text-white"
                    style={{ fontSize: "23px" }}
                  >
                    <i className="fab fa-facebook"></i>
                  </a>
                </li>
                <li className="list-inline-item">
                  <a
                    href="https://twitter.com"
                    className="btn-floating btn-sm text-white"
                    style={{ fontSize: "23px" }}
                  >
                    <i className="fab fa-twitter"></i>
                  </a>
                </li>
                <li className="list-inline-item">
                  <a
                    href="https://instagram.com"
                    className="btn-floating btn-sm text-white"
                    style={{ fontSize: "23px" }}
                  >
                    <i className="fab fa-instagram"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
