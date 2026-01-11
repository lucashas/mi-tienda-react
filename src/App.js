// En tu archivo src/App.js
import React, { useState, useEffect } from "react";
import Navbar from "./navbar/Navbar";
import Login from "./login/Login";
import Home from "./home/Home"; // Importamos el nuevo componente Home
import Footer from "./footer/Footer"; // Importamos el Footer
import Products from "./products/Products"; // Importamos Productos
import Contact from "./products/Contact"; // Importamos Contacto
import Cart from "./cart/Cart"; // Importamos el Carrito
import MyOrders from "./orders/MyOrders"; // Importamos Mis Pedidos
import { auth } from "./firebaseConfig";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [user, setUser] = useState(null); // Estado para almacenar el usuario autenticado
  const [loading, setLoading] = useState(true); // Estado para saber si aún está cargando la info del usuario
  const [cart, setCart] = useState([]); // Estado para el carrito

  useEffect(() => {
    // Suscribirse a los cambios en el estado de autenticación
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // Actualiza el estado del usuario
      setLoading(false); // Ya terminó de cargar
    });

    // Limpiar la suscripción cuando el componente se desmonte
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  // Función para agregar productos al carrito
  const addToCart = (product) => {
    setCart([...cart, product]);
    console.log(`¡${product.name} agregado al carrito!`);
    toast.success(`¡${product.name} agregado al carrito!`, {
      position: "bottom-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
  };

  // Función para eliminar productos del carrito por su índice
  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  // Función para vaciar el carrito después de una compra exitosa
  const clearCart = () => {
    setCart([]);
  };

  if (loading) {
    // Muestra un spinner o mensaje mientras se verifica el estado de autenticación
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    // Usamos flex-column y min-vh-100 para que el footer se empuje al final si hay poco contenido
    <div className="App d-flex flex-column min-vh-100">
      <ToastContainer />
      <Navbar user={user} onLogout={handleLogout} cartCount={cart.length} />
      <div style={{ marginTop: "90px" }} className="flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home user={user} onLogout={handleLogout} addToCart={addToCart} />
            }
          />
          {/* Ruta para Productos */}
          <Route
            path="/products"
            element={<Products addToCart={addToCart} />}
          />
          {/* Ruta para Contacto */}
          <Route path="/contacto" element={<Contact />} />
          {/* Ruta para el Carrito */}
          <Route
            path="/carrito"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
                user={user}
              />
            }
          />
          {/* Ruta para Mis Pedidos */}
          <Route path="/mis-pedidos" element={<MyOrders user={user} />} />
          <Route
            path="/login"
            element={user ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/register"
            element={
              user ? <Navigate to="/" /> : <Login isRegistering={true} />
            }
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
