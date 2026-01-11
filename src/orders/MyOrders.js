import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

const MyOrders = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        // Consultamos los pedidos donde userId coincida con el usuario actual
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid)
        );

        const querySnapshot = await getDocs(q);
        const ordersData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Ordenamos por fecha descendente en el cliente (del más reciente al más antiguo)
        ordersData.sort((a, b) => {
          const dateA = a.date?.seconds || 0;
          const dateB = b.date?.seconds || 0;
          return dateB - dateA;
        });

        setOrders(ordersData);
      } catch (error) {
        console.error("Error al obtener los pedidos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container my-5 text-center">
        <h3>Inicia sesión para ver tus pedidos</h3>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Mis Pedidos</h2>
      {orders.length === 0 ? (
        <div className="alert alert-info text-center">
          No tienes pedidos registrados.
        </div>
      ) : (
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {orders.map((order) => (
              <div key={order.id} className="card mb-4 shadow-sm border-0">
                <div className="card-header bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <div>
                    <small className="text-muted">ID: {order.id}</small>
                    <div className="fw-bold">
                      {order.date?.seconds
                        ? new Date(
                            order.date.seconds * 1000
                          ).toLocaleDateString()
                        : "Fecha no disponible"}
                    </div>
                  </div>
                  <span className="badge bg-primary rounded-pill">
                    {order.status ? order.status.toUpperCase() : "PROCESANDO"}
                  </span>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    {order.items &&
                      order.items.map((item, index) => (
                        <li
                          key={index}
                          className="list-group-item d-flex justify-content-between align-items-center px-0"
                        >
                          <div className="d-flex align-items-center">
                            <img
                              src={item.imageUrl || item.img}
                              alt={item.name}
                              style={{
                                width: "50px",
                                height: "50px",
                                objectFit: "cover",
                              }}
                              className="rounded me-3"
                            />
                            <span>{item.name}</span>
                          </div>
                          <span>{item.price}</span>
                        </li>
                      ))}
                  </ul>
                </div>
                <div className="card-footer bg-light d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <small className="text-muted">
                    Pago:{" "}
                    {order.buyer?.paymentMethod === "transferencia"
                      ? "Transferencia"
                      : "Contra Entrega"}
                  </small>
                  <h5 className="mb-0 text-primary">
                    Total: ${order.total?.toFixed(2)}
                  </h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
