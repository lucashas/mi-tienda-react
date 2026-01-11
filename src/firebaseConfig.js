import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Reemplaza lo siguiente con la configuración de tu proyecto de Firebase
// https://firebase.google.com/docs/web/setup#available-libraries
const firebaseConfig = {
  apiKey: "AIzaSyAknOywoSbVpoMwJQDmz4tnHSz1ZuebTLU",
  authDomain: "react-login-e129b.firebaseapp.com",
  projectId: "react-login-e129b",
  storageBucket: "react-login-e129b.firebasestorage.app",
  messagingSenderId: "963813993508",
  appId: "1:963813993508:web:f692e12bbd804a3bf83cb1",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta la instancia de autenticación para usarla en otros componentes
export const auth = getAuth(app);

export const db = getFirestore(app);
