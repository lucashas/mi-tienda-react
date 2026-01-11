import React, { useState } from "react";
import "./Cart.css";
import { Link } from "react-router-dom";
import { db } from "../firebaseConfig";
import { toast } from "react-toastify";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function Cart({ cart, removeFromCart, clearCart, user }) {
  const [buyer, setBuyer] = useState({
    name: "",
    address: "",
    phone: "",
    city: "",
    paymentMethod: "contra_entrega",
  });

  // Calcular el total sumando los precios
  const total = cart.reduce((sum, item) => {
    // Eliminamos el signo '$' y convertimos a número
    const priceNumber = parseFloat(item.price.replace("$", ""));
    return sum + priceNumber;
  }, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBuyer({ ...buyer, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Creamos el objeto de la orden
      const orderData = {
        buyer,
        items: cart,
        total,
        date: serverTimestamp(), // Fecha del servidor
        userId: user ? user.uid : "guest", // ID del usuario o 'guest' si no está logueado
        status: "generada",
      };

      // Guardamos en la colección "orders"
      await addDoc(collection(db, "orders"), orderData);

      const paymentText =
        buyer.paymentMethod === "contra_entrega"
          ? "contra entrega"
          : "vía transferencia";

      console.log(`¡Pedido realizado con éxito! El pago será ${paymentText}.`);
      toast.success(
        `¡Pedido realizado con éxito! El pago será ${paymentText}.`,
        {
          position: "bottom-right",
          theme: "light",
        }
      );
      if (clearCart) clearCart(); // Vaciamos el carrito
      setBuyer({
        name: "",
        address: "",
        phone: "",
        city: "",
        paymentMethod: "contra_entrega",
      }); // Limpiamos el formulario
    } catch (error) {
      console.error("Error al guardar la orden:", error);
      toast.error(
        "Hubo un problema al procesar tu pedido. Inténtalo de nuevo."
      );
    }
  };

  const cities = [
    "Quito",
    "Guayaquil",
    "Cuenca",
    "Santo Domingo",
    "Ambato",
    "Machala",
    "Manta",
    "Portoviejo",
    "Loja",
    "Riobamba",
    "Esmeraldas",
    "Ibarra",
    "Latacunga",
  ];

  return (
    <div className="container cart-container">
      <h2 className="text-center mb-4">Tu Carrito de Compras</h2>

      {cart.length === 0 ? (
        <div className="alert alert-info text-center">
          Tu carrito está vacío. ¡Ve a ver nuestros productos!
        </div>
      ) : (
        <div className="row">
          {/* Lista de Productos */}
          <div className="col-md-8">
            <ul className="list-group mb-3 shadow-sm">
              {cart.map((item, index) => (
                <li
                  key={index}
                  className="list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3"
                >
                  <div className="d-flex align-items-center">
                    {/* Manejo de imágenes de diferentes fuentes (Home vs Products) */}
                    <img
                      src={item.img || item.imageUrl}
                      alt={item.name}
                      className="cart-item-img rounded"
                    />
                    <div className="ms-3">
                      <h6 className="my-0 fw-bold">{item.name}</h6>
                      <small className="text-muted">{item.price}</small>
                    </div>
                  </div>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => removeFromCart(index)}
                    title="Eliminar del carrito"
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resumen de Compra */}
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Resumen</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-3">
                  <span>Total productos:</span>
                  <strong>{cart.length}</strong>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="h5">Total a pagar:</span>
                  <span className="h5 text-primary">${total.toFixed(2)}</span>
                </div>
                <hr />
                <h6 className="mb-3">Datos para el envío y Pago</h6>
                {!user && (
                  <div className="alert alert-info p-2 small">
                    Estás comprando como invitado.{" "}
                    <Link to="/login">Inicia sesión</Link> para guardar tu
                    historial.
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="mb-2">
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Nombre completo"
                      value={buyer.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-2">
                    <select
                      className="form-select"
                      name="city"
                      value={buyer.city}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Selecciona tu Ciudad...</option>
                      {cities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-2">
                    <input
                      type="text"
                      className="form-control"
                      name="address"
                      placeholder="Dirección de entrega"
                      value={buyer.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      placeholder="Teléfono de contacto"
                      value={buyer.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small text-muted">
                      Método de Pago:
                    </label>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        id="paymentCOD"
                        value="contra_entrega"
                        checked={buyer.paymentMethod === "contra_entrega"}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="paymentCOD">
                        Pago Contra Entrega
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        id="paymentTransfer"
                        value="transferencia"
                        checked={buyer.paymentMethod === "transferencia"}
                        onChange={handleInputChange}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="paymentTransfer"
                      >
                        Transferencia Bancaria
                      </label>
                    </div>
                    {buyer.paymentMethod === "transferencia" && (
                      <div className="alert alert-info mt-2 p-2 small">
                        <p className="mb-1 fw-bold">
                          Datos para transferencia:
                        </p>
                        <p className="mb-0">Banco: Pichincha</p>
                        <p className="mb-0">Tipo: Ahorros</p>
                        <p className="mb-0">Número: 2204567890</p>
                        <p className="mb-0">Titular: Mi Tienda S.A.</p>
                        <p className="mb-0">RUC: 1790012345001</p>
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-success w-100 btn-lg"
                  >
                    Confirmar Pedido
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
