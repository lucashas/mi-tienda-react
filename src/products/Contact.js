import React from "react";
import "./Contact.css"; // Importamos los estilos personalizados
import { toast } from "react-toastify";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Por favor, ingresa un correo electrónico válido.", {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });
      return;
    }

    toast.success("Mensaje enviado con éxito (simulación).", {
      position: "bottom-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
    e.target.reset();
  };

  return (
    <div className="container contact-page-container">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card contact-card shadow-lg">
            <div className="card-header contact-header text-center p-4">
              <h3 className="mb-0">
                <i className="fas fa-envelope me-2"></i>Contáctanos
              </h3>
              <p className="text-white-50 mb-0 mt-2">
                ¿Tienes alguna duda? Escríbenos.
              </p>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Tu nombre"
                    required
                  />
                  <label htmlFor="name">
                    <i className="fas fa-user me-2 text-muted"></i>Nombre
                    Completo
                  </label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="nombre@ejemplo.com"
                    required
                  />
                  <label htmlFor="email">
                    <i className="fas fa-at me-2 text-muted"></i>Correo
                    Electrónico
                  </label>
                </div>
                <div className="form-floating mb-4">
                  <textarea
                    className="form-control"
                    id="message"
                    placeholder="Escribe tu mensaje aquí..."
                    style={{ height: "150px" }}
                    required
                  ></textarea>
                  <label htmlFor="message">
                    <i className="fas fa-comment-dots me-2 text-muted"></i>
                    Mensaje
                  </label>
                </div>
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary contact-btn btn-lg"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enviar Mensaje
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
