Nexza Tech - Entrega Final React JS

Esta es una Single Page Application (SPA) de e-commerce desarrollada como proyecto final para el curso de React en Coderhouse. La tienda se especializa en hardware de alta gama, ofreciendo una experiencia de navegación fluida, segura y totalmente responsive.

Link del Proyecto: [https://proyectofinal-zaccheo.netlify.app/]


El proyecto ha sido desarrollado siguiendo los requisitos técnicos y de UX solicitados:

--------------------------------Arquitectura de Componentes------------------------------------- 

Componentes Contenedores: `ItemListContainer` y `ItemDetailContainer` encargados del fetching de datos y lógica de estado.

Componentes de Presentación: `ItemList`, `Item`, `ItemDetail`, `Cart` y `CartItem` dedicados a la interfaz de usuario.

Navegación: Gestión de rutas mediante `react-router-dom` para una navegación SPA sin recargas.

-----------------------------------Gestión de Datos y Estado Global------------------------------

Context API: Uso de `CartContext` para la administración global del carrito de compras.

Sincronización de Stock: Validación en tiempo real tanto en el detalle del producto como en el carrito (+/-), impidiendo superar el stock disponible en la base de datos.

Persistencia: Cálculo dinámico de unidades totales en el `CartWidget`, subtotales por producto y total general de la orden.

-----------------------------------Integración con Firebase (Firestore)---------------------------

Catálogo: Los productos se consumen directamente desde una colección de Cloud Firestore.

Ordenes de Compra: Al completar el checkout, se genera un documento en la colección `ordenes`, almacenando los datos del comprador, los items adquiridos y el timestamp del servidor.

---------------------------------------Experiencia de Usuario (UX)---------------------------------

Feedback Visual: Implementación de loaders (spinners) durante la carga de datos y renderizado condicional para carritos vacíos o errores.

Responsive Design: Diseño adaptado para dispositivos móviles (Media Queries) para garantizar una correcta visualización en todos los tamaños de pantalla.

Finalización: Se le otorga al usuario el ID único de su orden al finalizar la transacción exitosamente.


----------------------------------Tecnologías Utilizadas---------------------------------------------

React JS (Vite)
Firebase (Firestore)
React Router Dom
CSS3

--------------------------------------Instalación Local:---------------------------------------------

1. Clonar el repositorio: `git clone https://github.com/gerzack/ProyectoFinal-Zaccheo.git`
2. Instalar dependencias: `npm install`
3. Iniciar el servidor de desarrollo: `npm run dev`




Gerardo Zaccheo - Coderhouse (2026)