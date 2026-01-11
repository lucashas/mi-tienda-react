import { db } from "../firebaseConfig";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const collectionName = "items"; // Nombre de la colección en tu base de datos

// READ: Obtener todos los documentos
export const getItems = async () => {
  const querySnapshot = await getDocs(collection(db, collectionName));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// CREATE: Crear un nuevo documento
export const createItem = async (data) => {
  return await addDoc(collection(db, collectionName), data);
};

// UPDATE: Actualizar un documento existente
export const updateItem = async (id, data) => {
  const itemRef = doc(db, collectionName, id);
  return await updateDoc(itemRef, data);
};

// DELETE: Eliminar un documento
export const deleteItem = async (id) => {
  const itemRef = doc(db, collectionName, id);
  return await deleteDoc(itemRef);
};
