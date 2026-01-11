# Mi Tienda - Aplicación Web de E-commerce

**Mi Tienda** es una aplicación web de comercio electrónico desarrollada con **React**. El proyecto ofrece una interfaz interactiva y responsiva para la visualización de productos destacados y cuenta con un panel de administración integrado conectado a **Firebase Firestore**.

**🔗 Demo en vivo:** [https://react-login-e129b.web.app](https://react-login-e129b.web.app)

## 📋 Descripción General

El aplicativo permite a los usuarios navegar por un catálogo de productos tecnológicos gestionados en tiempo real. Incluye funcionalidades de autenticación y una sección administrativa protegida por roles para realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar).

### Características Principales

- **Hero Section:** Bienvenida visual con llamada a la acción.
- **Catálogo Dinámico:** Renderizado de productos obtenidos en tiempo real desde Firestore.
- **Gestión de Usuarios:** Login y Logout integrados (Firebase Authentication).
- **Panel de Administración (CRUD):** Interfaz para agregar, editar y eliminar productos, accesible solo para administradores.
- **Persistencia de Datos:** Los cambios en el inventario se guardan en la nube.
- **Diseño Responsivo:** Adaptado a dispositivos móviles mediante Bootstrap y CSS.

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework:** React.js
- **Base de Datos:** Firebase Firestore (NoSQL).
- **Autenticación:** Firebase Authentication.
- **Estilos:** CSS personalizado (`Home.css`) y Bootstrap.
- **Iconos:** FontAwesome.
- **Gestión de Paquetes:** NPM.

## 🚀 Instalación y Ejecución

En el directorio del proyecto, puedes ejecutar:

### `npm install`

Instala las dependencias necesarias para el proyecto.

### `npm start`

Ejecuta la aplicación en modo de desarrollo.\
Abre http://localhost:3000 para verla en tu navegador.

## ⚙️ Configuración

### 1. Firebase

Asegúrate de configurar tu archivo `src/firebaseConfig.js` con las credenciales de tu proyecto de Firebase.

### 2. Administración

La lógica de administración se encuentra en `src/home/Home.js`. Se valida el correo electrónico del usuario contra una constante para mostrar el panel de administración:

```javascript
const adminEmail = "stalinrobles@gmail.com";
```
