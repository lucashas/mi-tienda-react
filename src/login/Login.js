import React, { useState, useEffect } from "react";
import "./Login.css"; // Importamos nuestro archivo de estilos
import { registerUser, loginUser } from "../services/authService";

function Login({ isRegistering: initialIsRegistering = false }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(initialIsRegistering);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsRegistering(initialIsRegistering);
  }, [initialIsRegistering]);

  const handleSubmit = async (event) => {
    // Prevenimos el comportamiento por defecto del formulario
    event.preventDefault();
    setError(null); // Limpiamos errores anteriores

    if (isRegistering) {
      // Lógica para registrar un nuevo usuario
      try {
        await registerUser(email, password);
        alert("¡Usuario registrado con éxito! Ahora puedes iniciar sesión.");
        setIsRegistering(false); // Cambiamos al modo de login
      } catch (firebaseError) {
        console.error("Error en el registro:", firebaseError);
        // Aquí puedes traducir los códigos de error a mensajes más amigables
        if (firebaseError.code === "auth/email-already-in-use") {
          setError("Este correo electrónico ya está en uso.");
        } else if (firebaseError.code === "auth/weak-password") {
          setError("La contraseña debe tener al menos 6 caracteres.");
        } else {
          setError(
            `Error al registrar: ${
              firebaseError.message || "Ocurrió un error desconocido."
            }`
          );
        }
      }
    } else {
      // Lógica para iniciar sesión
      try {
        await loginUser(email, password);
        // No es necesario el alert, la app redirigirá sola.
        // Aquí es donde normalmente redirigirías al usuario
      } catch (firebaseError) {
        console.error("Error al iniciar sesión:", firebaseError);
        if (
          firebaseError.code === "auth/user-not-found" ||
          firebaseError.code === "auth/wrong-password" ||
          firebaseError.code === "auth/invalid-credential"
        ) {
          setError("El correo o la contraseña son incorrectos.");
        } else {
          setError(
            `Error técnico: ${
              firebaseError.message || "Ocurrió un error desconocido."
            }`
          );
        }
      }
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="login-container mt-5">
            <div className="card shadow-lg border-0 rounded-lg">
              <div className="card-header">
                <h3
                  className="text-center font-weight-light my-4"
                  style={{ fontWeight: 300 }}
                >
                  {isRegistering ? "Registrarse" : "Iniciar Sesión"}
                </h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      className="form-control"
                      id="inputEmail"
                      type="email"
                      placeholder="nombre@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <label htmlFor="inputEmail">Correo Electrónico</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      className="form-control"
                      id="inputPassword"
                      type="password"
                      placeholder="Contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <label htmlFor="inputPassword">Contraseña</label>
                  </div>

                  {/* Mostrar errores de Firebase */}
                  {error && (
                    <div className="alert alert-danger small p-2">{error}</div>
                  )}

                  {/* Botón de envío */}
                  <div className="d-flex align-items-center justify-content-end mt-4 mb-0">
                    <button type="submit" className="btn btn-primary">
                      {isRegistering ? "Registrarse" : "Ingresar"}
                    </button>
                  </div>
                </form>
              </div>
              <div className="card-footer text-center py-3">
                <div className="small">
                  <a
                    href="#!"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsRegistering(!isRegistering);
                      setError(null); // Limpiar errores al cambiar de modo
                    }}
                  >
                    {isRegistering
                      ? "¿Ya tienes una cuenta? Inicia Sesión"
                      : "¿Necesitas una cuenta? ¡Regístrate!"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
